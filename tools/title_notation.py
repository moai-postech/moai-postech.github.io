"""시트에 적힌 논문·모델 이름을 원 제목 표기로 바꾼다. seminar_sync.py 와 ai_study_sync.py 가 함께 쓴다(교수 2026-12-29)."""
import re

# 시트에는 pi1, pi0.5 처럼 영어로 적어도 되고, 사이트에는 원 제목 표기인 그리스 문자와 아래첨자(π₁, π₀.₅)로 쓴다(교수 2026-12-29).
# 띄어 쓴 pi 1 은 제목 맨 앞일 때만 바꾼다(Raspberry Pi 5 같은 이름을 건드리지 않게).
PI_MODEL = re.compile(r"(?:^\s*(?:pi|π)[ _]?|(?<![^\W_])(?:pi|π)_?)(\d+(?:\.\d+)?)(?![^\W_])", re.I)
SUBSCRIPT = str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")


def display_title(title):
    """시트에 적힌 제목을 원 제목 표기로."""
    return PI_MODEL.sub(lambda m: "π" + m[1].translate(SUBSCRIPT), title)
