"""Shrink site images without visible quality loss (교수 2026-12-17: PDF 와 같은 기준을 그림에도).

Usage:
  python3 tools/compress_img.py FILE.jpg ...        rewrite each file in place when it passes
  python3 tools/compress_img.py --check FILE.png    exit 1 if a file would still shrink (pre-push)
  python3 tools/compress_img.py --all               every tracked PNG/JPG/WebP in the repository

What it does, per file (same quality bar as compress_pdf.py, no format or name change):
  1. Size. The site grid is at most 1200 px wide, so an image whose longer side exceeds
     2400 px (twice that, for retina screens) is scaled down to 2400 px. Smaller images keep
     every pixel.
  2. Encoding. JPEG is re-encoded at quality 92 without chroma subsampling, keeping the
     colour profile (EXIF orientation is applied to the pixels first). PNG is re-saved
     losslessly with maximum compression; transparency is kept. WebP is re-encoded at
     quality 92 (lossless WebP stays lossless).
  3. The file is replaced only if it shrinks by >= 5 % and keeps the same mode.
SVG and GIF are left alone. Needs: pip install pillow
"""
import io, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    Image = None

MAX_SIDE, QUALITY, MIN_SAVING = 2400, 92, 0.05
EXTS = (".png", ".jpg", ".jpeg", ".webp")


def compress(path):
    """Return (new_bytes or None, old_size, new_size)."""
    orig = Path(path).read_bytes()
    try:
        im = Image.open(io.BytesIO(orig))
        fmt = im.format
        lossless_webp = fmt == "WEBP" and im.info.get("lossless", False)
        icc = im.info.get("icc_profile")
        im = ImageOps.exif_transpose(im)
        if max(im.size) > MAX_SIDE:
            s = MAX_SIDE / max(im.size)
            im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        buf = io.BytesIO()
        kw = {"icc_profile": icc} if icc else {}
        if fmt == "JPEG":
            if im.mode not in ("RGB", "L", "CMYK"):
                im = im.convert("RGB")
            im.save(buf, "JPEG", quality=QUALITY, subsampling=0, optimize=True, progressive=True, **kw)
        elif fmt == "PNG":
            im.save(buf, "PNG", optimize=True, compress_level=9, **kw)
        elif fmt == "WEBP":
            im.save(buf, "WEBP", quality=100 if lossless_webp else QUALITY,
                    lossless=lossless_webp, method=6, **kw)
        else:
            return None, len(orig), len(orig)
        out = buf.getvalue()
    except Exception as e:
        print(f"  skip {path}: {e}", file=sys.stderr)
        return None, len(orig), len(orig)
    if len(out) > len(orig) * (1 - MIN_SAVING):
        return None, len(orig), len(out)
    return out, len(orig), len(out)


def shrink(path):
    """Compress one file in place when it passes the check. Returns True if the file changed."""
    if Image is None:
        print(f"  compress_img: pillow 가 없어 {path} 를 줄이지 않았다(pip install pillow)", file=sys.stderr)
        return False
    new, old_n, new_n = compress(path)
    if new is None:
        return False
    Path(path).write_bytes(new)
    print(f"  compress_img: {old_n/1e3:.0f} KB -> {new_n/1e3:.0f} KB  {path}")
    return True


def main(argv):
    check = "--check" in argv
    files = [a for a in argv if not a.startswith("--") and a.lower().endswith(EXTS)]
    if "--all" in argv:
        root = Path(__file__).resolve().parent.parent
        out = subprocess.run(["git", "ls-files", "-z", "*.png", "*.jpg", "*.jpeg", "*.webp"],
                             cwd=root, capture_output=True, text=True).stdout
        files = [str(root / f) for f in out.split("\0") if f]
    before = after = 0
    pending = []
    with ProcessPoolExecutor() as pool:
        results = list(pool.map(compress, files))
    for f, (new, old_n, new_n) in zip(files, results):
        before += old_n
        if new is None:
            after += old_n
            continue
        after += new_n
        pending.append(f)
        print(f"{old_n/1e3:7.0f} KB -> {new_n/1e3:6.0f} KB  {f}")
        if not check:
            Path(f).write_bytes(new)
    print(f"total {before/1e6:.1f} MB -> {after/1e6:.1f} MB, {len(pending)} of {len(files)} files")
    if check and pending:
        print("Run: python3 tools/compress_img.py " + " ".join(pending), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    if Image is None:
        sys.exit("pip install pillow")
    sys.exit(main(sys.argv[1:]))
