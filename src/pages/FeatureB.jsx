// src/pages/FeatureB.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Send,
  Settings,
  Activity,
  User,
  Image as ImageIcon,
  BadgeCheck,
} from "lucide-react";
import { chatWithCopilot, analyzeFabricImage } from "../api";

const FeatureB = () => {
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: "assistant",
      content:
        "I am your Textile Optimization Copilot. I analyse machine data, QA standards and sustainability targets to balance quality with resource use. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [visionLoading, setVisionLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [inspection, setInspection] = useState(null);

  const [costPriority, setCostPriority] = useState(5);
  const [ecoFocus, setEcoFocus] = useState(75);

  // -------- Chat send ----------
  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: trimmed,
    };

    setInput("");
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const conversation = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const reply = await chatWithCopilot({
        messages: conversation,
        price: costPriority,
        ecoPackage: ecoFocus,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: reply.content,
        },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          role: "assistant",
          content:
            "I couldn’t respond right now. Please try again in a few seconds.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // -------- Vision upload ----------
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setInspection(null);
  };

  const handleAnalyzeImage = async () => {
    if (!imageFile || visionLoading) return;

    const now = Date.now();

    // Add a “user” style message saying we uploaded an image
    setMessages((prev) => [
      ...prev,
      {
        id: now,
        role: "user",
        content: `Uploaded fabric photo (${imageFile.name}). Please assess quality and root causes.`,
      },
    ]);

    setVisionLoading(true);

    try {
      const analysis = await analyzeFabricImage(imageFile);

      const issues =
        (analysis.issues || []).map((i) => `• ${i}`).join("\n") ||
        "No major issues detected.";
      const actions =
        (analysis.actions || []).map((a) => `• ${a}`).join("\n") ||
        "Continue monitoring for drift.";

      const formatted = `Fabric QA Result — Grade ${
        analysis.grade ?? "N/A"
      }${
        analysis.qualityScore != null
          ? ` (${analysis.qualityScore}/100)`
          : ""
      }\n\n${
        analysis.summary || "No summary provided."
      }\n\nIssues:\n${issues}\n\nActions:\n${actions}`;

      setMessages((prev) => [
        ...prev,
        {
          id: now + 1,
          role: "assistant",
          content: formatted,
        },
      ]);

      setInspection({
        ...analysis,
        fileName: imageFile.name,
      });
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 3,
          role: "assistant",
          content:
            "Vision analysis failed. Please retry with another image or check your connection.",
        },
      ]);
    } finally {
      setVisionLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <section className="section-block">
        <h1>AI Optimization Copilot</h1>
        <p>
          Chat with an agent that understands your machines, costs and
          sustainability goals and suggests tuned set-points.
        </p>
      </section>

      <div className="feature-grid feature-grid--copilot">
        {/* LEFT: Chat panel */}
        <motion.div
          className="copilot-chat-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Scrollable messages */}
          <div className="chat-window">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                className={`chat-message ${
                  msg.role === "user"
                    ? "chat-message-user"
                    : "chat-message-assistant"
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {msg.role === "assistant" && (
                  <div
                    className="chat-avatar"
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: "var(--bg-panel-soft)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid var(--border-light)",
                    }}
                  >
                    <Cpu color="var(--accent-yellow)" size={18} />
                  </div>
                )}

                <div className="chat-bubble">
                  {msg.content.split("\n").map((line, i) => (
                    <p
                      key={i}
                      style={{
                        marginBottom:
                          line.trim() === "" ? "0.5rem" : "0",
                      }}
                    >
                      {line}
                    </p>
                  ))}
                </div>

                {msg.role === "user" && (
                  <div
                    className="chat-avatar"
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: "var(--accent-green)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#000",
                    }}
                  >
                    <User size={18} />
                  </div>
                )}
              </motion.div>
            ))}

            {loading && (
              <motion.div
                className="chat-message chat-message-assistant"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div
                  className="chat-avatar"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "var(--bg-panel-soft)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid var(--border-light)",
                  }}
                >
                  <Cpu color="var(--accent-yellow)" size={18} />
                </div>
                <div
                  className="chat-bubble"
                  style={{
                    color: "var(--accent-lime)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <Activity className="spin" size={16} /> Thinking…
                </div>
              </motion.div>
            )}
          </div>

          {/* Fixed typing bar inside the chat card */}
          <form onSubmit={handleSend} className="chat-input-bar">
            <div className="chat-input-inner">
              <input
                className="chat-input"
                placeholder="e.g., Reduce shade variation on Line D3…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button className="chat-send-btn" type="submit">
                <Send size={18} />
              </button>
            </div>
          </form>
        </motion.div>

        {/* RIGHT: Vision + sliders + snapshot */}
        <motion.div
          className="copilot-sidepanel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
        >
          {/* Fabric Vision */}
          <div className="info-card">
            <h3 className="chart-card-title">
              <ImageIcon size={20} style={{ marginRight: 8 }} />
              Fabric QA Vision
            </h3>

            <label
              htmlFor="fabric-upload"
              style={{
                marginTop: "1rem",
                padding: "1rem",
                border: "1px dashed var(--border-light)",
                borderRadius: "12px",
                background: "rgba(190, 242, 45, 0.05)",
                display: "flex",
                gap: "1rem",
                alignItems: "center",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  border: "1px solid var(--border-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--bg-panel-soft)",
                }}
              >
                <ImageIcon size={22} color="var(--accent-yellow)" />
              </div>
              <div>
                <p
                  style={{
                    color: "var(--text-main)",
                    marginBottom: "0.25rem",
                  }}
                >
                  Upload fabric photo
                </p>
                <p
                  style={{
                    color: "var(--text-dim)",
                    fontSize: "0.85rem",
                  }}
                >
                  JPG/PNG up to 5MB
                </p>
              </div>
              <input
                id="fabric-upload"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageChange}
              />
            </label>

            {imagePreview && (
              <div
                style={{
                  marginTop: "1rem",
                  borderRadius: "12px",
                  overflow: "hidden",
                  border: "1px solid var(--border-light)",
                }}
              >
                <img
                  src={imagePreview}
                  alt="Fabric preview"
                  style={{
                    width: "100%",
                    maxHeight: "180px",
                    objectFit: "cover",
                  }}
                />
              </div>
            )}

            <button
              onClick={handleAnalyzeImage}
              disabled={!imageFile || visionLoading}
              className="pill-button"
              style={{
                width: "100%",
                marginTop: "1rem",
                justifyContent: "center",
              }}
            >
              {visionLoading ? (
                <>
                  <Activity size={16} className="spin" /> Analyzing
                  image…
                </>
              ) : (
                <>
                  <Cpu size={16} /> Run QA analysis
                </>
              )}
            </button>

            {inspection && (
              <div
                style={{
                  marginTop: "1rem",
                  padding: "1rem",
                  border: "1px solid var(--border-light)",
                  borderRadius: "12px",
                  background: "rgba(52, 211, 153, 0.08)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <BadgeCheck
                    size={18}
                    color="var(--accent-green)"
                  />
                  <strong>Grade {inspection.grade}</strong>
                  {typeof inspection.qualityScore === "number" && (
                    <span
                      style={{
                        color: "var(--accent-lime)",
                        fontWeight: 600,
                      }}
                    >
                      {" "}
                      | {inspection.qualityScore}/100
                    </span>
                  )}
                </div>
                {inspection.summary && (
                  <p
                    style={{
                      marginBottom: "0.5rem",
                      color: "var(--text-main)",
                    }}
                  >
                    {inspection.summary}
                  </p>
                )}

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                    fontSize: "0.9rem",
                  }}
                >
                  {(inspection.issues || []).slice(0, 3).map((it, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "0.5rem",
                        alignItems: "flex-start",
                      }}
                    >
                      <span style={{ color: "var(--accent-yellow)" }}>
                        •
                      </span>
                      <span>{it}</span>
                    </div>
                  ))}
                  {(inspection.actions || []).length > 0 && (
                    <div>
                      <strong>Actions:</strong>{" "}
                      {inspection.actions.join("; ")}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sliders */}
          <div className="info-card">
            <h3 className="chart-card-title">
              <Settings size={20} style={{ marginRight: 8 }} />
              Tuning priorities
            </h3>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-secondary)",
                marginBottom: "1rem",
              }}
            >
              Tell the copilot how hard to push for cost savings vs
              sustainability.
            </p>

            <div className="slider-group">
              <div className="slider-label">
                <span className="slider-label-name">
                  Cost sensitivity
                </span>
                <span className="slider-label-value">
                  {costPriority}/10
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={costPriority}
                onChange={(e) =>
                  setCostPriority(parseInt(e.target.value, 10))
                }
              />
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <span className="slider-label-name">
                  Sustainability focus (%)
                </span>
                <span className="slider-label-value">
                  {ecoFocus}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={ecoFocus}
                onChange={(e) =>
                  setEcoFocus(parseInt(e.target.value, 10))
                }
              />
            </div>

            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--text-dim)",
                marginTop: "0.75rem",
              }}
            >
              The sliders are sent with every query so optimisation
              suggestions match your current goals.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FeatureB;
