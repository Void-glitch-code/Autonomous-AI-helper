"""Custom look: styles, header and the stage route map."""
from html import escape
import streamlit as st

CSS = """<style>
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=Source+Sans+3:wght@400;600&display=swap');
.stApp{font-family:'Source Sans 3',sans-serif}
h1,h2,h3,.brand{font-family:'Bricolage Grotesque',sans-serif!important;letter-spacing:-.01em}
.block-container{max-width:980px;padding-top:3.5rem}
.hero{background:#152238;color:#fff;padding:28px 32px;border-radius:4px 28px 4px 4px;margin-bottom:12px}
.brand{font-size:2.3rem;font-weight:800;line-height:1.1}
.hero p{margin:6px 0 0;color:#c9d4ee;max-width:60ch}
.stTabs [data-baseweb="tab-list"]{gap:4px;flex-wrap:wrap}
.stTabs [data-baseweb="tab"]{padding:6px 14px;font-weight:600}
.stButton>button,.stFormSubmitButton>button,.stDownloadButton>button{border-radius:999px;font-weight:600}
[data-testid="stExpander"],[data-testid="stForm"]{background:#fff;border-radius:10px}
[data-testid="stMetric"]{border-left:4px solid #2547D0;padding-left:12px}
.route{list-style:none;padding:0;margin:8px 0 20px}
.route li{position:relative;padding:0 0 18px 44px;margin:0}
.route li:before{content:"";position:absolute;left:13px;top:26px;bottom:0;border-left:3px dashed #b8c3dc}
.route li:last-child:before{display:none}
.dot{position:absolute;left:0;top:0;width:28px;height:28px;border-radius:50%;background:#fff;
border:3px solid #2547D0;text-align:center;line-height:22px;font-weight:600;color:#152238}
.done .dot{background:#12805C;border-color:#12805C;color:#fff}
.bar{position:relative;height:8px;background:#dde3f0;border-radius:8px;margin-top:6px}
.bar i{display:block;height:100%;border-radius:8px;background:#2547D0}
.done .bar i{background:#12805C}
.bar b{position:absolute;left:70%;top:-3px;width:2px;height:14px;background:#B86E00}
</style>"""


def header():
    st.html(CSS + '<div class="hero"><div class="brand">Pathway Agent</div>'
            '<p>Find your gaps, follow a route that adapts, and rehearse the interview.</p></div>')


def route(stages):
    items = ""
    for i, x in enumerate(stages, 1):
        m = x.get("mastery", 0)
        state = "done" if x.get("done") else ""
        items += (f'<li class="{state}"><span class="dot">{i}</span>'
                  f'<strong>{escape(x["title"])}</strong> ({x["hours"]} h, mastery {m:.2f})'
                  f'<div class="bar"><i style="width:{m:.0%}"></i><b></b></div></li>')
    st.html(f'<ol class="route">{items}</ol>')
