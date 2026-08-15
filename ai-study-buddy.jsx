import React, { useState } from "react";

export default function AIStudyBuddy() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [revealed, setRevealed] = useState({});

  const askAI = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setRevealed({});

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `You are a friendly study buddy for a second-year engineering student. Explain the topic "${topic}" simply, in 3-4 short sentences a beginner can follow. Then write exactly 3 multiple-choice quiz questions to check understanding.

Respond with ONLY valid JSON, no markdown fences, no preamble, in this exact shape:
{"explanation": "string", "quiz": [{"question": "string", "options": ["a","b","c","d"], "answerIndex": 0}]}`,
            },
          ],
        }),
      });

      const data = await response.json();
      const textBlock = data.content?.find((b) => b.type === "text");
      const raw = (textBlock?.text || "").replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(raw);
      setResult(parsed);
    } catch (err) {
      setError("Couldn't reach the AI just now. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) askAI();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#1B2333",
        fontFamily: "'Source Serif 4', Georgia, serif",
        padding: "32px 16px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=JetBrains+Mono:wght@400;500&display=swap');
        .sb-input::placeholder { color: #A9A398; }
        .sb-btn:active { transform: translateY(1px); }
        .sb-quiz-opt:hover { background: #F1ECDF; }
        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; animation: none !important; }
        }
      `}</style>

      <div style={{ width: "100%", maxWidth: 640 }}>
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#5FB8A6",
              marginBottom: 10,
            }}
          >
            AI Tools &amp; Mini Project
          </div>
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 6vw, 38px)",
              color: "#FAF7EF",
              margin: 0,
              letterSpacing: "-0.01em",
            }}
          >
            AI Study Buddy
          </h1>
          <p style={{ color: "#9AA3B8", fontSize: 14.5, marginTop: 8, lineHeight: 1.6 }}>
            Type any topic from your syllabus. Claude explains it in plain terms and
            quizzes you, right in the margin — like a teacher's red pen.
          </p>
        </div>

        {/* Notebook page */}
        <div
          style={{
            background:
              "repeating-linear-gradient(#FAF7EF, #FAF7EF 34px, #E4DFCE 35px)",
            borderRadius: 4,
            padding: "28px 24px 24px 44px",
            position: "relative",
            boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
          }}
        >
          {/* margin rule */}
          <div
            style={{
              position: "absolute",
              left: 28,
              top: 0,
              bottom: 0,
              width: 1,
              background: "#C1443C",
              opacity: 0.55,
            }}
          />

          <label
            style={{
              display: "block",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#8B8478",
              marginBottom: 8,
            }}
          >
            Today's topic
          </label>
          <textarea
            className="sb-input"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. Gradient Descent, Normalization in DBMS, Recursion..."
            rows={2}
            style={{
              width: "100%",
              resize: "none",
              border: "none",
              outline: "none",
              background: "transparent",
              fontFamily: "'Source Serif 4', serif",
              fontSize: 18,
              color: "#1B2333",
              lineHeight: "35px",
            }}
          />

          <button
            className="sb-btn"
            onClick={askAI}
            disabled={loading || !topic.trim()}
            style={{
              marginTop: 6,
              background: loading ? "#8B8478" : "#2F8F7A",
              color: "#FAF7EF",
              border: "none",
              padding: "10px 20px",
              borderRadius: 6,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              cursor: loading || !topic.trim() ? "default" : "pointer",
              transition: "transform 0.05s ease",
            }}
          >
            {loading ? "Thinking…" : "Ask AI"}
          </button>

          {error && (
            <p style={{ color: "#C1443C", fontSize: 13.5, marginTop: 14 }}>{error}</p>
          )}

          {/* AI margin note */}
          {result && (
            <div style={{ marginTop: 26 }}>
              <div
                style={{
                  borderLeft: "3px dashed #C1443C",
                  paddingLeft: 16,
                  marginBottom: 22,
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#C1443C",
                    marginBottom: 6,
                  }}
                >
                  ✎ AI explains
                </div>
                <p style={{ color: "#1B2333", fontSize: 16, lineHeight: 1.7, margin: 0 }}>
                  {result.explanation}
                </p>
              </div>

              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#2F8F7A",
                  marginBottom: 10,
                }}
              >
                Check your understanding
              </div>

              {result.quiz?.map((q, qi) => (
                <div
                  key={qi}
                  style={{
                    background: "#FFFEFA",
                    border: "1px solid #E4DFCE",
                    borderRadius: 6,
                    padding: 14,
                    marginBottom: 12,
                  }}
                >
                  <p style={{ margin: "0 0 10px", color: "#1B2333", fontSize: 15, fontWeight: 600 }}>
                    {qi + 1}. {q.question}
                  </p>
                  {q.options?.map((opt, oi) => {
                    const isRevealed = revealed[qi] !== undefined;
                    const isCorrect = oi === q.answerIndex;
                    const isPicked = revealed[qi] === oi;
                    return (
                      <div
                        key={oi}
                        className="sb-quiz-opt"
                        onClick={() =>
                          setRevealed((r) => ({ ...r, [qi]: r[qi] === undefined ? oi : r[qi] }))
                        }
                        style={{
                          padding: "8px 10px",
                          borderRadius: 4,
                          fontSize: 14,
                          color: "#1B2333",
                          cursor: isRevealed ? "default" : "pointer",
                          background: isRevealed && isCorrect ? "#E3F2EC" : "transparent",
                          border:
                            isRevealed && isPicked && !isCorrect
                              ? "1px solid #C1443C"
                              : "1px solid transparent",
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 11,
                            color: "#8B8478",
                          }}
                        >
                          {String.fromCharCode(97 + oi)}
                        </span>
                        {opt}
                        {isRevealed && isCorrect && (
                          <span style={{ marginLeft: "auto", color: "#2F8F7A", fontSize: 12 }}>
                            ✓ correct
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}

          {!result && !loading && !error && (
            <p
              style={{
                marginTop: 22,
                color: "#8B8478",
                fontSize: 13.5,
                fontStyle: "italic",
              }}
            >
              Your explanation and a quick 3-question quiz will appear here.
            </p>
          )}
        </div>

        <p
          style={{
            textAlign: "center",
            color: "#5B6478",
            fontSize: 12,
            fontFamily: "'JetBrains Mono', monospace",
            marginTop: 20,
          }}
        >
          Built by Jayesh Kadam · powered by the Claude API
        </p>
      </div>
    </div>
  );
}
