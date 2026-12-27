"""Orchestrator tests. Run: streamlit run evals.py"""
import streamlit as st
from orchestrator import decide


def stage(n, mastery=0, attempts=0, done=False, res=False):
    return {"number": n, "title": f"Stage {n}", "done": done, "mastery": mastery,
            "attempts": attempts, "has_resources": res}


CASES = [  # name, stages, expected action, expected stage
    ("untested", [stage(1), stage(2)], "quiz", 1),
    ("struggling", [stage(1, 0.5, 1)], "resources", 1),
    ("has resources", [stage(1, 0.5, 1, res=True)], "quiz", 1),
    ("stuck", [stage(1, 0.3, 3, res=True)], "replan", 1),
    ("all done", [stage(1, 0.8, 3, True)], "interview", None),
    ("move on", [stage(1, 0.8, 3, True), stage(2)], "quiz", 2),
]

st.text_input("Groq API key", type="password", key="api_key")
st.selectbox("Model", ["openai/gpt-oss-120b", "openai/gpt-oss-20b"], key="model")
if st.button("Run tests") and st.session_state.api_key:
    passed = 0
    for name, stages, action, number in CASES:
        d = decide({"stages": stages, "job_demand": {}, "history": "[]"})
        ok = d.action == action and number in (None, d.stage)
        passed += ok
        st.write(f"{'✅' if ok else '❌'} {name}: expected {action}, got {d.action}")
    st.metric("Accuracy", f"{passed}/{len(CASES)}")
