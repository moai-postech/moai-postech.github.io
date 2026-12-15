from pathlib import Path
from urllib.parse import urljoin,urlsplit,urlunsplit
import urllib.request,hashlib,json,re,zipfile,concurrent.futures
from bs4 import BeautifulSoup,Comment
import argparse,datetime
parser=argparse.ArgumentParser(description='Archive a submitted public server-rendered demo as local static pages. Requires a built course page for the common footer.')
parser.add_argument('source')
parser.add_argument('destination',help='Destination directory relative to the site repository')
parser.add_argument('--date',required=True,help='Verified archive date, YYYY-MM-DD')
args=parser.parse_args()
repo=Path(__file__).resolve().parent.parent
root=repo/args.destination
root.mkdir(parents=True,exist_ok=True)
origin=args.source.rstrip('/')
prefix='/'+args.destination.strip('/')+'/'
home=urllib.request.urlopen(origin+'/',timeout=60).read().decode()
links={a.get('href') for a in BeautifulSoup(home,'html.parser').find_all('a') if (a.get('href') or '').startswith('/')}
links={urlunsplit((*urlsplit(p)[:4],'')) for p in links}
links.add('/')
assert len(links)<30,links

def pagefile(path):
 u=urlsplit(path);slug=u.path.strip('/').replace('/','_') or 'index'
 if u.query:slug+='_'+hashlib.sha256(u.query.encode()).hexdigest()[:10]
 return slug+'.html'
routefiles={p:pagefile(p) for p in sorted(links)}
assets={};rawpages={}
def get(url):
 req=urllib.request.Request(url,headers={'User-Agent':'MOAI-Course-Archive/1.0'})
 return urllib.request.urlopen(req,timeout=60).read()
def getpage(p):return p,(home.encode() if p=='/' else get(origin+p))
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
 for p,b in ex.map(getpage,routefiles):rawpages[p]=b
asseturls=set()
for b in rawpages.values():
 s=BeautifulSoup(b,'html.parser')
 for tag in s.find_all(['link','img','source']):
  attr='href' if tag.name=='link' else 'src'
  v=tag.get(attr)
  if not v:continue
  if tag.name=='link' and not set(tag.get('rel',[]))&{'stylesheet','icon','apple-touch-icon'}:continue
  u=urljoin(origin,v)
  if urlsplit(u).netloc==urlsplit(origin).netloc:asseturls.add(u)
def assetname(url):
 p=urlsplit(url).path
 ext=Path(p).suffix or '.bin'
 return 'assets/'+hashlib.sha256(url.encode()).hexdigest()[:14]+ext
pending=asseturls
for level in range(3):
 if not pending:break
 def load(u):return u,get(u)
 new=set()
 with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
  for u,b in ex.map(load,sorted(pending)):
   assets[u]=b
   if urlsplit(u).path.endswith('.css'):
    for ref in re.findall(r'url\([\'\"]?([^\)\'\"]+)',b.decode()):
     if not ref.startswith('data:'):new.add(urljoin(u,ref))
 pending=new-set(assets)
(root/'assets').mkdir(exist_ok=True)
for u,b in assets.items():
 if urlsplit(u).path.endswith('.css'):
  css=b.decode()
  def repl(m):
   absolute=urljoin(u,m.group(1))
   return 'url("'+prefix+assetname(absolute)+'")' if absolute in assets else m.group(0)
  b=re.sub(r'url\([\'\"]?([^\)\'\"]+)[\'\"]?\)',repl,css).encode()
 (root/assetname(u)).write_bytes(b)
for p,b in rawpages.items():
 s=BeautifulSoup(b,'html.parser')
 # Resolve streamed React boundaries into ordinary visible HTML.
 for template in list(s.find_all('template',id=re.compile(r'^B:'))):
  hidden=s.find(id=template['id'].replace('B:','S:',1))
  if hidden is None:continue
  cur=template.next_sibling;depth=0
  while cur is not None:
   nxt=cur.next_sibling
   if isinstance(cur,Comment):
    marker=str(cur)
    if marker=='/$':
     if depth==0:break
     depth-=1
    elif marker in ('$','$?','$~','$!'):depth+=1
   cur.extract();cur=nxt
  for child in list(hidden.contents):template.insert_before(child.extract())
  template.decompose();hidden.decompose()
 for tag in s.find_all('script'):tag.decompose()
 for tag in s.find_all('link'):
  rel=set(tag.get('rel',[]))
  if rel & {'preload','modulepreload','prefetch','canonical'}:tag.decompose();continue
  u=urljoin(origin,tag.get('href',''))
  if u in assets:tag['href']=prefix+assetname(u)
 for tag in s.find_all(['img','source']):
  u=urljoin(origin,tag.get('src',''))
  if u in assets:tag['src']=prefix+assetname(u)
  if tag.get('srcset'):del tag['srcset']
 for a in s.find_all('a'):
  href=a.get('href','');u=urlsplit(href)
  if href.startswith('/') or href.startswith(origin):
   key=u.path+('?' +u.query if u.query else '')
   if key in routefiles:a['href']=prefix+routefiles[key]+('#'+u.fragment if u.fragment else '')
   elif u.path in routefiles:a['href']=prefix+routefiles[u.path]+('#'+u.fragment if u.fragment else '')
 for btn in s.find_all('button'):
  btn['disabled']='';btn['title']='This control requires the live service. This is an archived snapshot.'
 for inp in s.find_all(['input','select','textarea']):inp['disabled']=''
 style=s.new_tag('style');style.string='.moai-archive{background:#182233;color:#edf2f7;padding:10px 18px;font:14px/1.5 system-ui;border-bottom:1px solid #536275;position:relative;z-index:9999}.moai-archive a{color:#a6d4ff;text-decoration:underline}button[disabled]{cursor:default}'
 s.head.append(style)
 banner=s.new_tag('div',attrs={'class':'moai-archive'});banner.append('MOAI Lab archive · '+args.date+'. Saved pages and displayed data; live quotes and interactive controls are unavailable. ')
 a=s.new_tag('a',href=prefix+'index.html');a.string='Archive home';banner.append(a);banner.append(' · ')
 a=s.new_tag('a',href=prefix+'archive-source.zip');a.string='Download saved pages';banner.append(a)
 s.body.insert(0,banner)
 for foot in s.find_all('footer'):foot.name='div'
 footer_source=(repo/'_site/teaching/26f-data-engineering/project/index.html').read_text()
 footer=BeautifulSoup(footer_source,'html.parser').find('footer')
 assert footer is not None
 for node in footer.find_all(['a','img']):
  for attr in ('href','src'):
   value=node.get(attr,'')
   if value and not value.startswith(('http','/','#')):node[attr]='/'+value
 s.body.append(footer)
 extra=s.new_tag('style');extra.string='.site-foot{padding:32px 24px;background:#f8f8f8;color:#252525;font:13px/1.6 system-ui;border-top:1px solid #ddd;margin-top:32px}.site-foot .foot-main{display:flex;justify-content:space-between;gap:24px;max-width:1200px;margin:auto}.site-foot .foot-lab a{display:flex;align-items:center;gap:8px;font-size:16px}.site-foot .foot-lab img{width:28px;height:28px}.site-foot .foot-line{display:block}.site-foot .foot-side{text-align:right}.site-foot .foot-postech img{width:180px;height:auto}.site-foot p{margin:6px 0}.site-foot a{color:#252525}@media(max-width:600px){.site-foot .foot-main{display:block}.site-foot .foot-side{text-align:left;margin-top:20px}}'
 s.head.append(extra)
 (root/routefiles[p]).write_text(str(s))
manifest={'source':origin,'archived_date':args.date,'mode':'static snapshot','limitations':['No live quotes, server API, or client-side interactive controls.'],'pages':[{'source':origin+p,'file':f,'sha256_original':hashlib.sha256(rawpages[p]).hexdigest()} for p,f in routefiles.items()],'assets':[{'source':u,'file':assetname(u),'sha256_original':hashlib.sha256(b).hexdigest()} for u,b in assets.items()]}
(root/'archive.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
with zipfile.ZipFile(root/'archive-source.zip','w',zipfile.ZIP_DEFLATED) as z:
 for p,b in rawpages.items():z.writestr('pages/'+routefiles[p],b)
 for u,b in assets.items():z.writestr(assetname(u),b)
 z.writestr('archive.json',json.dumps(manifest,indent=2))
print(json.dumps({'pages':len(rawpages),'assets':len(assets),'bytes':sum(p.stat().st_size for p in root.rglob('*') if p.is_file()),'files':routefiles},ensure_ascii=False))
