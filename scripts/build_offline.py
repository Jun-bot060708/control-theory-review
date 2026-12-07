# -*- coding: utf-8 -*-
"""校验数据完整性、执行隐私脱敏扫描，并打包单文件离线版 control_exam_review_offline.html"""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent

JS_FILES = [
    "data/meta.js",
    "data/syllabus.js",
    "data/problems.js",
    "data/bilibili.js",
    "data/vocab.js",
    "data/plan9d.js",
    "diagrams.js",
    "app.js",
]

FORBIDDEN_PRIVACY_TOKENS = [
    "贺苗",
    "Miao, He",
    "Miao,He",
    "hemiao@",
    "15959278769",
    "2412408134",
    "叶俊宏",
]


def validate_and_privacy_scan():
    # 1. 隐私扫描
    for p in ROOT.rglob("*"):
        if not p.is_file():
            continue
        if p.name == "build_offline.py" or "__pycache__" in p.parts:
            continue
        if p.suffix.lower() in {".html", ".js", ".css", ".md", ".py"}:
            txt = p.read_text(encoding="utf-8", errors="ignore")
            for tok in FORBIDDEN_PRIVACY_TOKENS:
                assert tok not in txt, f"隐私脱敏违规：{p} 中包含 `{tok}`"

    # 2. 数据条目数量与唯一性核对
    prob_txt = (ROOT / "data/problems.js").read_text(encoding="utf-8")
    prob_ids = re.findall(r'id:\s*"(P\d+)"', prob_txt)
    assert len(prob_ids) == 15 and len(set(prob_ids)) == 15, f"原题数量异常: {prob_ids}"

    bili_txt = (ROOT / "data/bilibili.js").read_text(encoding="utf-8")
    bili_ps = re.findall(r'\{\s*p:\s*(\d+),', bili_txt)
    assert len(bili_ps) == 39 and len(set(bili_ps)) == 39, f"B站分P数量异常: {len(bili_ps)}"

    vocab_txt = (ROOT / "data/vocab.js").read_text(encoding="utf-8")
    vocab_ids = re.findall(r'id:\s*"(V\d+)"', vocab_txt)
    assert len(vocab_ids) == 36 and len(set(vocab_ids)) == 36, f"词汇数量异常: {len(vocab_ids)}"

    plan_txt = (ROOT / "data/plan9d.js").read_text(encoding="utf-8")
    days = re.findall(r'day:\s*(\d+),', plan_txt)
    assert len(days) == 9 and len(set(days)) == 9, f"9天计划天数异常: {days}"

    print(
        f"[OK] 数据与隐私校验通过: {len(prob_ids)} 原题, {len(bili_ps)} B站分P, "
        f"{len(vocab_ids)} 词汇, {len(days)} 天冲刺计划, 0 隐私违规。"
    )


def build_offline():
    index_html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "styles.css").read_text(encoding="utf-8")

    out_html = index_html.replace(
        '<link rel="stylesheet" href="styles.css" />',
        f"<style>\n{css}\n</style>",
    )
    assert out_html != index_html, "styles.css 替换失败"

    js_bundle = []
    for rel in JS_FILES:
        src = (ROOT / rel).read_text(encoding="utf-8")
        assert "</script>" not in src, f"{rel} 不可包含 </script>"
        js_bundle.append(f"/* === {rel} === */\n{src}")

    script_tags_block = "\n".join(
        f'  <script src="{rel}"></script>' for rel in JS_FILES
    )
    assert script_tags_block in out_html, "index.html 中 script 标签区块未命中"

    out_html = out_html.replace(
        script_tags_block,
        "<script>\n" + "\n\n".join(js_bundle) + "\n</script>",
    )

    out_path = ROOT / "control_exam_review_offline.html"
    out_path.write_text(out_html, encoding="utf-8")
    size_kb = out_path.stat().st_size / 1024
    print(f"[OK] 已生成全离线单文件版: {out_path} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    try:
        validate_and_privacy_scan()
        build_offline()
    except AssertionError as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        sys.exit(1)
