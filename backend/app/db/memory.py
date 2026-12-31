"""Long-term memory in a local SQLite file, keyed by learner name."""
import json
import sqlite3
import streamlit as st

KEYS = ("profile", "assessment", "stages")


def run(sql, args=()):
    con = sqlite3.connect("pathway.db")
    try:
        with con:
            con.execute("CREATE TABLE IF NOT EXISTS state(name TEXT PRIMARY KEY, data TEXT)")
            con.execute("CREATE TABLE IF NOT EXISTS events(name TEXT, kind TEXT, detail TEXT, "
                        "at TEXT DEFAULT CURRENT_TIMESTAMP)")
            return con.execute(sql, args).fetchall()
    finally:
        con.close()


def who():
    return st.session_state.get("learner") or "me"


def log_event(kind, detail):
    run("INSERT INTO events(name, kind, detail) VALUES(?,?,?)",
        (who(), kind, json.dumps(detail)))


def history():
    return run("SELECT at, kind, detail FROM events WHERE name=? AND kind!='decision' "
               "ORDER BY rowid DESC LIMIT 10", (who(),))


def save_state():
    data = json.dumps({k: st.session_state[k] for k in KEYS})
    run("INSERT OR REPLACE INTO state VALUES(?,?)", (who(), data))


def load_state():
    rows = run("SELECT data FROM state WHERE name=?", (who(),))
    if rows:
        st.session_state.update(json.loads(rows[0][0]))
    return bool(rows)
