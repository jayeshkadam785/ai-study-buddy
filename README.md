# 🤖 AI Study Buddy (AI Tools & Mini Project)

A mini web app that uses the **Claude API** to explain any topic in plain language and auto-generate a 3-question quiz to check understanding — built as a hands-on way to explore how AI tools can assist with coding, learning, and productivity.

## 🎯 What This Project Explores
- **ChatGPT / Gemini / Copilot / Claude** were used throughout to scaffold the React component, debug the API response parsing, and refine the UI copy — a real example of AI-assisted coding.
- The app itself demonstrates AI as a **learning tool**: instead of searching for an explanation, a student types a topic and gets a simple explanation + self-check quiz instantly.
- Shows a real integration with a large language model API (structured JSON prompting, parsing, error handling) — not just a chatbot wrapper.

## ✨ How It Works
1. Student types any topic (e.g. "Gradient Descent", "Normalization in DBMS")
2. The app sends a prompt to the Claude API asking for:
   - A short, beginner-friendly explanation
   - 3 multiple-choice questions in strict JSON format
3. The response is parsed and rendered as a notebook "margin note" with an interactive quiz
4. Clicking an option reveals whether it's correct

## 🛠️ Tech Used
- React (functional component, hooks)
- Claude API (`claude-sonnet-4-6`) via `fetch`
- Structured JSON output prompting for reliable parsing
- Inline CSS with a notebook/margin-note visual theme

## 🚀 How to Run
This is a React artifact — open `ai-study-buddy.jsx` in the Claude.ai Artifacts environment (or any React sandbox with API access) and it runs directly. No API key setup needed inside Claude.ai.

## 📚 Key Learnings
- Prompting an LLM for **strict JSON output** makes it reliable to use inside a real UI, not just for chat
- Small UX touches (revealing correct answers on click, loading states, error messages) make an AI feature feel like a real product feature, not a demo
- AI tools sped up the entire build — from component structure to debugging to copywriting

## 👤 Author
Jayesh Kadam
GitHub: [jayeshkadam785](https://github.com/jayeshkadam785)

#Python #AI #ClaudeAPI #TechTitans
