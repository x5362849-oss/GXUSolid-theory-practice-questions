#!/usr/bin/env python3
"""把 questions.md 解析成结构化题库 questions.js
用法: python3 parse.py [questions.md 的目录] [输出目录]
默认按仓库结构: pandoc 输出在 build/quiz/questions.md，题库输出到 www/
"""
import re, json, pathlib, subprocess, sys

BASE = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parent.parent / "build" / "quiz")
OUTDIR = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else pathlib.Path(__file__).resolve().parent.parent / "www")

SRC = BASE / "questions.md"
OUT = OUTDIR / "questions.js"
OUT.parent.mkdir(parents=True, exist_ok=True)

text = SRC.read_text(encoding="utf-8")

# 章节映射（按题号区间）
CHAPTERS = [
    (1, 11, "晶体结构与对称性"),
    (12, 13, "固体结合与弹性"),
    (14, 23, "晶格振动"),
    (24, 31, "缺陷、扩散与热学性质"),
    (32, 38, "自由电子论"),
    (39, 40, "金属输运"),
    (41, 55, "能带理论"),
    (56, 58, "超导"),
    (59, 60, "磁性与输运"),
    (61, 65, "晶格振动与元激发"),
    (66, 72, "综合复习"),
]

def chapter_of(no):
    for a, b, name in CHAPTERS:
        if a <= no <= b:
            return name
    return "其他"

def qtype(no, title, body):
    head = title + body[:300]
    if "【计算题】" in title or re.search(r"计算|求", head[:120]):
        return "计算"
    if re.search(r"证明|求证|试证", head[:150]):
        return "证明"
    return "简答"

# 切分：# 第N题　标题 ... 直到下一个 # 第N题 或 附录
pattern = re.compile(r"^# 第(\d+)题[　\s]*(.*)$", re.M)
matches = list(pattern.finditer(text))
questions = []
for idx, m in enumerate(matches):
    no = int(m.group(1))
    title = m.group(2).strip()
    body = text[m.end(): matches[idx + 1].start() if idx + 1 < len(matches) else len(text)]
    body = body.strip()
    # 用 pandoc 把 markdown 正文（含表格、列表、公式）转成 HTML
    body_html = subprocess.run(
        ["pandoc", "-f", "markdown", "-t", "html", "--mathjax", "--wrap=none"],
        input=body, capture_output=True, text=True, check=True
    ).stdout
    # 后处理：删掉 figcaption（docx 正文已带图注，且其中公式分隔符丢失）；
    # 去掉 img 的固定宽高，避免小屏拉伸变形（CSS max-width 兜底）
    body_html = re.sub(r"<figcaption.*?</figcaption>", "", body_html, flags=re.S)
    body_html = re.sub(r'(<img\b[^>]*?)\sstyle="[^"]*"', r"\1", body_html)
    is_dup = "重复题" in title or "原题重复" in body[:100]
    dup_of = None
    dm = re.search(r"与第\s*(\d+)\s*题重复", title)
    if dm:
        dup_of = int(dm.group(1))
    questions.append({
        "id": f"q{no:03d}",
        "no": no,
        "stem": title,
        "answer": body_html,
        "type": qtype(no, title, body),
        "chapter": chapter_of(no),
        "duplicate": is_dup,
        "duplicate_of": dup_of,
    })

# dedupe no
assert len({q["no"] for q in questions}) == len(questions), "题号重复"
print(f"共解析 {len(questions)} 题")
from collections import Counter
print(Counter(q["type"] for q in questions))
print(Counter(q["chapter"] for q in questions))

js = "// 由 parse.py 自动生成\nwindow.QUESTIONS = " + json.dumps(questions, ensure_ascii=False, indent=1) + ";\n"
OUT.write_text(js, encoding="utf-8")
print(f"写入 {OUT} ({OUT.stat().st_size//1024} KB)")
