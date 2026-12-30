
import streamlit as st
import json
import os

FILE = "notes.json"

st.set_page_config(page_title="My Notes App", page_icon="📝")

st.title("📝 My Simple Notes App")
st.write("Write, save and manage your personal notes!")

if os.path.exists(FILE):
    with open(FILE, "r") as f:
        notes = json.load(f)
else:
    notes = []

st.subheader("Create a New Note")

title = st.text_input("Note Title")
content = st.text_area("Write your note here")

if st.button("Save Note"):
    if title and content:
        notes.append({"title": title, "content": content})
        with open(FILE, "w") as f:
            json.dump(notes, f, indent=4)
        st.success("Note saved successfully!")
        st.rerun()
    else:
        st.warning("Please enter both title and content.")

st.subheader("Your Saved Notes")

if notes:
    for i, note in enumerate(notes):
        with st.expander(note["title"]):
            st.write(note["content"])
            if st.button("Delete Note", key=f"delete_{i}"):
                notes.pop(i)
                with open(FILE, "w") as f:
                    json.dump(notes, f, indent=4)
                st.rerun()
else:
    st.info("No notes yet. Create your first note!")
