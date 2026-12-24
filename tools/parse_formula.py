#!/usr/bin/env python3
"""解析《固体理论公式手册》markdown → www/formulas.js

输入: 公式手册 docx 经 pandoc 转出的 markdown（## 章 / ### 公式 / $$公式$$ / 列表字段）
输出: window.FORMULAS = [ {chapter, items:[{no, name, latex, symbols, usage, src}]} ]
用法: pandoc 手册.docx -t markdown -o /tmp/fh.md && python3 tools/parse_formula.py /tmp/fh.md
"""
import json
import re
import sys

def strip_md(s):
    """去掉行内 markdown 标记，保留 LaTeX 定界符"""
    s = re.sub(r'\*\*(.+?)\*\*', r'\1', s)          # **粗体**
    s = re.sub(r'(?<!\\)`(.+?)`', r'\1', s)         # `行内代码`
    s = s.replace('--', '——')                        # pandoc 的 em-dash
    return s.strip()

def main(path):
    text = open(path, encoding='utf-8').read()
    chapters = []

    # 按 "## " 切章（第一块是标题和说明，跳过）
    parts = re.split(r'\n## ', text)
    for part in parts[1:]:
        lines = part.split('\n')
        chap_title = strip_md(lines[0]).strip()
        items = []

        # 按 "### " 切公式条目
        blocks = re.split(r'\n### ', '\n'.join(lines[1:]))
        for block in blocks[1:]:
            blines = block.split('\n')
            title = strip_md(blines[0]).strip()

            # 收集 $$...$$ 公式块（可能多条，用换行连接）
            latex = re.findall(r'\$\$\s*(.*?)\s*\$\$', block, re.S)
            latex = [l.replace('\n', ' ').strip() for l in latex]

            # 解析四个字段：-   **字段名**：内容（含后续缩进行）
            fields = {}
            cur = None
            buf = []
            for line in blines[1:]:
                m = re.match(r'^-\s+\*\*(.+?)\*\*[：:]\s*(.*)$', line)
                if m:
                    if cur:
                        fields[cur] = strip_md(' '.join(buf))
                    cur = m.group(1)
                    buf = [m.group(2)]
                elif cur is not None and (line.startswith('    ') or not line.strip()):
                    buf.append(line.strip())
                elif cur is not None:
                    fields[cur] = strip_md(' '.join(buf))
                    cur = None
                    buf = []
            if cur:
                fields[cur] = strip_md(' '.join(buf))

            # 公式编号，如 1.1
            no_m = re.match(r'(\d+\.\d+)', title)
            no = no_m.group(1) if no_m else ''
            name = re.sub(r'^\d+\.\d+\s*', '', title)

            items.append({
                'no': no,
                'name': name,
                'latex': latex,
                'symbols': fields.get('符号含义', ''),
                'usage': fields.get('怎么用', ''),
                'src': fields.get('出自', ''),
            })
        if items:
            chapters.append({'chapter': chap_title, 'items': items})

    out = 'window.FORMULAS = ' + json.dumps(chapters, ensure_ascii=False, indent=1) + ';'
    with open('www/formulas.js', 'w', encoding='utf-8') as f:
        f.write(out)

    n = sum(len(c['items']) for c in chapters)
    print(f'✓ 共 {len(chapters)} 章 {n} 条公式 → www/formulas.js')
    for c in chapters:
        print(f'  {c["chapter"]}: {len(c["items"])} 条')

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '/tmp/formula_handbook.md')
