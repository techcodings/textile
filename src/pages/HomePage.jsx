// src/pages/HomePage.jsx
import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CloudUpload,
  Cpu,
  BarChart3,
  Zap,
  Database,
  Link as LinkIcon,
  TrendingUp,
  Layers,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { generateDashboardOverview } from "../api";

const HomePage = () => {
  const [overview, setOverview] = useState(null);
  const [showAgentA, setShowAgentA] = useState(false);
  const [showAgentB, setShowAgentB] = useState(false);

  useEffect(() => {
    generateDashboardOverview().then(setOverview);
  }, []);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="page-wrapper">
      {/* --- HERO SECTION --- */}
      <motion.section
        className="hero-section"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div className="hero-left" variants={fadeUpVariants}>
          <p className="hero-eyebrow">Textile Intelligence Studio</p>
          <h1 className="hero-title">
            Detect Defects.
            <br />
            <span className="hero-title-highlight">Optimize Resources.</span>
          </h1>
          <p className="hero-subtitle">
            The unified platform for modern textile mills. Fuse{" "}
            <strong>Computer Vision</strong>, <strong>IoT Sensors</strong> and{" "}
            <strong>QA Data</strong> to predict fabric quality and optimise loom
            performance in real time.
          </p>
          <div className="hero-actions">
            <Link to="/feature-1" className="primary-cta">
              Launch Inspector <ArrowRight size={20} />
            </Link>
            <Link to="/feature-2" className="secondary-cta">
              Open Copilot
            </Link>
          </div>
        </motion.div>

        {/* Hero Animation: Scanning Mockup */}
        <motion.div className="hero-right" variants={fadeUpVariants}>
          <div
            className="chart-card"
            style={{
              height: "400px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              background: "var(--bg-panel)",
            }}
          >
            {/* Laser Scan Effect */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "2px",
                background: "var(--accent-green)",
                boxShadow: "0 0 20px var(--accent-green)",
                animation: "scanDown 3s infinite ease-in-out",
                zIndex: 10,
              }}
            ></div>

            <Layers
              size={80}
              color="var(--text-secondary)"
              style={{ opacity: 0.3, marginBottom: "1.5rem" }}
            />
            <h3
              style={{
                color: "var(--text-main)",
                marginBottom: "0.5rem",
              }}
            >
              System Active
            </h3>
            <p style={{ color: "var(--text-dim)" }}>
              Monitoring 24 looms · Real time
            </p>

            {overview && (
              <div
                className="kpi-strip-grid"
                style={{ width: "90%", marginTop: "2rem" }}
              >
                <div className="kpi-card">
                  <span className="kpi-label">Forecasted yield</span>
                  <span className="kpi-value" style={{ fontSize: "1.4rem" }}>
                    {overview.summary.forecastedRevenueLabel}
                  </span>
                </div>
                <div className="kpi-card">
                  <span className="kpi-label">Active alerts</span>
                  <span
                    className="kpi-value"
                    style={{
                      fontSize: "1.4rem",
                      color: "var(--accent-alert)",
                    }}
                  >
                    {overview.summary.activeTrendsTrackedLabel}
                  </span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.section>

      {/* --- PROCESS SECTION --- */}
      <motion.section
        className="section-block"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <h2>A smarter way to run your mill</h2>
        <div className="process-grid">
          {/* Step 1 */}
          <motion.div className="process-card" variants={fadeUpVariants}>
            <div className="process-icon">
              <CloudUpload size={32} />
            </div>
            <h3>1. Ingest data</h3>
            <p>
              Connect loom telemetry, inline cameras, QA reports and ERP history
              into a single AI workspace.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div className="process-card" variants={fadeUpVariants}>
            <div className="process-icon">
              <Cpu size={32} />
            </div>
            <h3>2. Analyse &amp; predict</h3>
            <p>
              Our AI agents fuse this data to find hidden defect patterns,
              forecast risk and simulate process changes.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div className="process-card" variants={fadeUpVariants}>
            <div className="process-icon">
              <BarChart3 size={32} />
            </div>
            <h3>3. Generate insights</h3>
            <p>
              Receive clear dashboards, alerts and optimisation suggestions you
              can act on in the same shift.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* --- FEATURE CARDS SECTION --- */}
      <motion.section
        className="section-block"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <h2 style={{ marginBottom: "2rem" }}>Explore the AI agents</h2>
        <div className="feature-grid">
          <motion.div
            className="info-card"
            variants={fadeUpVariants}
            whileHover={{
              y: -8,
              borderColor: "var(--accent-green)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <BarChart3
                size={32}
                color="var(--accent-lime)"
                style={{ marginBottom: "1rem" }}
              />
              <span className="module-pill module-pill-green">
                MODULE A
              </span>
            </div>
            <h3>Fabric Inspection</h3>
            <p style={{ marginBottom: "1rem" }}>
              Automated defect detection with inline cameras and sensor
              telemetry. Predict batch quality before production finishes.
            </p>
            <Link
              to="/feature-1"
              style={{
                color: "var(--accent-green)",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              View dashboard <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            className="info-card"
            variants={fadeUpVariants}
            whileHover={{
              y: -8,
              borderColor: "var(--accent-yellow)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <Cpu
                size={32}
                color="var(--accent-yellow)"
                style={{ marginBottom: "1rem" }}
              />
              <span className="module-pill module-pill-yellow">
                MODULE B
              </span>
            </div>
            <h3>Optimization Copilot</h3>
            <p style={{ marginBottom: "1rem" }}>
              Chat with an agent that understands your machines, costs and
              sustainability goals and suggests tuned set points.
            </p>
            <Link
              to="/feature-2"
              style={{
                color: "var(--accent-yellow)",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              Start chat <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* --- WHAT EACH AGENT DOES (like your 3 screenshots) --- */}
      <motion.section
        className="section-block agent-detail-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        variants={containerVariants}
      >
        <div className="agent-detail-header">
          <h2>What each AI agent actually does</h2>
          <p>
            Short summaries by default, with extra detail only when you click{" "}
            <strong>Read more</strong>.
          </p>
        </div>

        <div className="agent-detail-grid">
          {/* Agent A */}
          <motion.article
            className={`agent-card ${showAgentA ? "agent-card-expanded" : ""}`}
            variants={fadeUpVariants}
            layout
          >
            <div className="agent-card-pill">MODULE A</div>
            <h3>Fabric Inspection Agent</h3>
            <p className="agent-card-subtitle">
              Always-on fabric radar that blends images, loom data and QA notes
              to show where defects are building up across lines, shifts and
              batches.
            </p>

            {!showAgentA && (
              <button
                type="button"
                className="agent-readmore-btn"
                onClick={() => setShowAgentA(true)}
              >
                Read more <ArrowRight size={14} />
              </button>
            )}

            {showAgentA && (
              <div className="agent-detail-list">
                <div>
                  <h4>What it looks at</h4>
                  <ul>
                    <li>High-resolution fabric photos from inline cameras.</li>
                    <li>
                      Loom settings, speed, tension and environment telemetry.
                    </li>
                    <li>QA grades, defect tags and free-text comments.</li>
                  </ul>
                </div>
                <div>
                  <h4>What it gives you</h4>
                  <ul>
                    <li>
                      Defect maps per roll with severity, type and density.
                    </li>
                    <li>
                      Batch quality score with yield / rework / scrap
                      estimates.
                    </li>
                    <li>
                      Root-cause hints linking issues to machines or
                      conditions.
                    </li>
                  </ul>
                </div>
                <div>
                  <h4>Best used for</h4>
                  <ul>
                    <li>Moving from manual checking to inline QA.</li>
                    <li>Spotting drift on lines before rejects spike.</li>
                    <li>
                      Answering “Which lines are quietly becoming risky right
                      now?”.
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  className="agent-readmore-btn agent-readmore-secondary"
                  onClick={() => setShowAgentA(false)}
                >
                  Show less
                </button>
              </div>
            )}
          </motion.article>

          {/* Agent B */}
          <motion.article
            className={`agent-card ${showAgentB ? "agent-card-expanded" : ""}`}
            variants={fadeUpVariants}
            layout
          >
            <div className="agent-card-pill">MODULE B</div>
            <h3>AI Optimization Copilot</h3>
            <p className="agent-card-subtitle">
              A creative R&amp;D partner that turns plain-language production
              goals into concrete changes to speed, recipes and maintenance
              schedules.
            </p>

            {!showAgentB && (
              <button
                type="button"
                className="agent-readmore-btn"
                onClick={() => setShowAgentB(true)}
              >
                Read more <ArrowRight size={14} />
              </button>
            )}

            {showAgentB && (
              <div className="agent-detail-list">
                <div>
                  <h4>Input you provide</h4>
                  <ul>
                    <li>
                      Prompts like “smooth out shade variation on Line D3”.
                    </li>
                    <li>
                      Constraints such as “do not increase water by more than
                      5%”.
                    </li>
                    <li>
                      Context like fabric type, buyer tolerance and
                      cost/eco-priority.
                    </li>
                  </ul>
                </div>
                <div>
                  <h4>What it generates</h4>
                  <ul>
                    <li>
                      Tuned set-points and process tweaks with clear reasoning.
                    </li>
                    <li>
                      Simulated impact on quality, resource use and expected
                      yield.
                    </li>
                    <li>
                      “If-we-do-this” scenarios you can compare before changing
                      the line.
                    </li>
                  </ul>
                </div>
                <div>
                  <h4>Best used for</h4>
                  <ul>
                    <li>Early-stage trials on new fabric or buyers.</li>
                    <li>
                      Reducing water / energy usage without sacrificing
                      quality.
                    </li>
                    <li>
                      Answering “If we launch this change, what are the
                      trade-offs?”.
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  className="agent-readmore-btn agent-readmore-secondary"
                  onClick={() => setShowAgentB(false)}
                >
                  Show less
                </button>
              </div>
            )}
          </motion.article>
        </div>
      </motion.section>

      {/* --- TECH STACK SECTION --- */}
      <motion.section
        className="section-block"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <h2>Powered by an advanced AI stack</h2>
        <p
          style={{
            textAlign: "center",
            maxWidth: "600px",
            margin: "0 auto",
            marginBottom: "2rem",
          }}
        >
          We do not just use AI – we use the right AI for each data type in
          your factory.
        </p>

        <div className="tech-grid">
          <motion.div className="tech-card" variants={fadeUpVariants}>
            <div className="tech-icon-box">
              <Database size={24} />
            </div>
            <div>
              <h4>Unified data backbone</h4>
              <p style={{ fontSize: "0.9rem" }}>
                Connects cameras, PLCs, QA systems and ERP into a single,
                queryable layer.
              </p>
            </div>
          </motion.div>

          <motion.div className="tech-card" variants={fadeUpVariants}>
            <div className="tech-icon-box">
              <Zap size={24} />
            </div>
            <div>
              <h4>Vision + time-series models</h4>
              <p style={{ fontSize: "0.9rem" }}>
                Specialised models for both pixel-level defect detection and
                sensor drift patterns.
              </p>
            </div>
          </motion.div>

          <motion.div className="tech-card" variants={fadeUpVariants}>
            <div className="tech-icon-box">
              <LinkIcon size={24} />
            </div>
            <div>
              <h4>RAG &amp; domain knowledge</h4>
              <p style={{ fontSize: "0.9rem" }}>
                Uses QA manuals and buyer specs so suggestions stay within your
                real-world constraints.
              </p>
            </div>
          </motion.div>

          <motion.div className="tech-card" variants={fadeUpVariants}>
            <div className="tech-icon-box">
              <TrendingUp size={24} />
            </div>
            <div>
              <h4>Real-time analytics</h4>
              <p style={{ fontSize: "0.9rem" }}>
                Streams live KPIs, heatmaps and forecast charts to help teams
                act before problems grow.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* --- CTA SECTION --- */}
      <motion.section
        className="section-block"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2>Ready to build what&apos;s next?</h2>
        <p>
          Stop guessing and start innovating. Use our AI agents to find your
          next winning batch or product.
        </p>
        <br />
        <Link to="/feature-1" className="btn-glow">
          START FORECASTING
        </Link>
      </motion.section>
    </div>
  );
};

export default HomePage;
