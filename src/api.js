// src/api.js
import OpenAI from "openai";

// Simulating network latency for a realistic feel
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Convert an uploaded image file to a base64 string for GPT-4o-mini.
const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result || "";
      const base64 = String(result).split(",")[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const buildOpenAIClient = () => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) return null;

  return new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true,
  });
};

/**
 * Feature 1: Automated Fabric Inspection Data
 * Simulates Computer Vision (CV) defects and IoT Sensor readings.
 */
export async function generateTrendForecast(options = {}) {
  await delay(800); 

  const { category = "Denim", region = "Line 1", timeHorizon } = options;

  // Generate synthetic realism
  const defectBase = Math.random() * 4 + 1; // 1% to 5%
  const yieldVal = 100 - defectBase;

  return {
    summary: {
      totalForecastedRevenueLabel: `${yieldVal.toFixed(1)}% Yield`,
      totalForecastedRevenueChangeLabel: defectBase > 3 ? "-1.2% vs Avg" : "+0.5% vs Avg",
      hotSkuName: `${category} - ${region}`,
      hotSkuUnitsLabel: `Defects: ${defectBase.toFixed(1)}%`,
      hotSkuChangeLabel: defectBase > 3.5 ? "Critical" : "Stable",
      emergingTrendsCountLabel: "3 Active Alerts",
      emergingTrendsChangeLabel: "New: Oil Spots",
      overallSentimentLabel: "Production OK",
      overallSentimentChangeLabel: "No downtime"
    },
    // Time-series data for the chart
    forecastSeries: [
      { name: "08:00", "Citrus Soda": defectBase + 0.2, "Berry Blast": yieldVal - 0.2 },
      { name: "09:00", "Citrus Soda": defectBase - 0.5, "Berry Blast": yieldVal + 0.5 },
      { name: "10:00", "Citrus Soda": defectBase + 1.0, "Berry Blast": yieldVal - 1.0 },
      { name: "11:00", "Citrus Soda": defectBase, "Berry Blast": yieldVal },
      { name: "12:00", "Citrus Soda": defectBase - 0.8, "Berry Blast": yieldVal + 0.8 },
    ],
    sentimentBreakdown: [
      { name: "Grade A", value: 85 },
      { name: "Grade B", value: 10 },
      { name: "Reject", value: 5 }
    ],
    topTrends: [
      { name: "Oil Stain", probability: 85 },
      { name: "Misweave", probability: 45 }
    ],
    pricePromotionInsights: [
      { scenario: "Lower Speed 5%", expectedLiftPercent: 12, notes: "Reduces vibration defects" },
      { scenario: "Check Tension", expectedLiftPercent: 8, notes: "Prevents breakage" }
    ],
    competitorInsights: [
      { event: "Market Standard", impact: "Your yield is Top 10%." }
    ],
    alerts: [
      "Oil leak detected on Loom #04.",
      "Humidity low in Weaving Hall."
    ],
    // Coordinates for visual defect map
    defectsFound: [
      { type: "Oil Stain", severity: "Minor", confidence: 98, x: 15, y: 25 },
      { type: "Misweave", severity: "Major", confidence: 88, x: 60, y: 45 },
      { type: "Slub", severity: "Minor", confidence: 92, x: 30, y: 80 }
    ],
    sensorTelemetry: [
      { name: "Speed", value: "850 RPM", status: "Normal" },
      { name: "Tension", value: "42 N", status: "Warning" },
      { name: "Humidity", value: "62%", status: "Normal" }
    ],
    qaRecommendations: [
      "Inspect nozzle on Loom #04.",
      "Calibrate tensioner on Beam 2."
    ]
  };
}

/**
 * Feature 2: Optimization Chatbot (GPT-4o-mini)
 * Conversational helper that talks like a process engineer.
 */
export async function chatWithCopilot({ messages = [], price, ecoPackage }) {
  const client = buildOpenAIClient();

  // Light fallback if no key is present.
  if (!client) {
    await delay(800);
    const lastUser = messages.filter(m => m.role === "user").slice(-1)[0]?.content || "your request";
    return {
      role: "assistant",
      content: `I can't reach GPT-4o right now, but here's a quick take.\n\nFor "${lastUser}", keep cost sensitivity at ${price}/10 and sustainability at ${ecoPackage}%. Adjust loom speed by -3% for stability, then run a 10m test and check GSM variance.\n\nAsk me again with an API key set to get deeper reasoning.`,
    };
  }

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.4,
    max_tokens: 500,
    messages: [
      {
        role: "system",
        content:
          "You are a concise textile process engineer. Give practical, stepwise adjustments for fabric quality vs sustainability. Keep replies short, bullet where helpful, avoid marketing fluff.",
      },
      {
        role: "user",
        content: `Context: Cost sensitivity ${price}/10, Eco focus ${ecoPackage}%.\nRespond to the conversation below.`,
      },
      ...messages.map((m) => ({ role: m.role, content: m.content })),
    ],
  });

  const reply = completion?.choices?.[0]?.message?.content || "No response.";
  return { role: "assistant", content: reply };
}

/**
 * Feature 2 (Extension): Fabric Quality Check via GPT-4o Mini
 * Accepts an uploaded fabric photo and returns a quality summary using multimodal vision.
 */
export async function analyzeFabricImage(file) {
  if (!file) throw new Error("No image supplied");

  // If no API key is present, return a synthetic response so the UI still works.
  const client = buildOpenAIClient();
  if (!client) {
    await delay(800);
    return {
      grade: "B",
      summary: "Minor irregularities detected. Likely tension drift or lint residue.",
      qualityScore: 82,
      issues: ["Slight shade variance on left edge", "Isolated knotting near mid-frame"],
      actions: ["Clean rollers and check tension calibration", "Run a 10m sample and re-measure GSM"],
    };
  }

  const base64Image = await toBase64(file);

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a textile QA inspector. Inspect defects like slubs, holes, stains, misweaves, or edge shading. Return concise JSON with grade (A-D), qualityScore (0-100), summary, issues, actions. Be decisive.",
      },
      {
        role: "user",
        content: [
          { type: "text", text: "Review this fabric photo for quality and return JSON as described." },
          {
            type: "image_url",
            image_url: {
              url: `data:${file.type};base64,${base64Image}`,
            },
          },
        ],
      },
    ],
    response_format: { type: "json_object" },
    max_tokens: 500,
  });

  const raw = completion?.choices?.[0]?.message?.content || "{}";
  let parsed = {};
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    parsed = {};
  }

  return {
    grade: parsed.grade || "Unscored",
    summary: parsed.summary || "No visible issues, but unable to parse full response.",
    qualityScore: parsed.qualityScore ?? null,
    issues: parsed.issues || [],
    actions: parsed.actions || [],
  };
}

/**
 * Dashboard Overview Data
 */
export async function generateDashboardOverview() {
  await delay(500);
  return {
    summary: {
      forecastedRevenueLabel: "94.2% Yield",
      forecastedRevenueChangeLabel: "+0.3% today",
      activeTrendsTrackedLabel: "3 Alerts",
      activeTrendsChangeLabel: "Critical: 1",
      newProductsIdeatedLabel: "8 Plans",
      newProductsChangeLabel: "Generated today",
      hotSkuName: "Cotton 40s",
      hotSkuVolumeLabel: "High Risk",
      hotSkuChangeLabel: "Check Line 2"
    },
    aiSummaryBullets: [
      "Loom #04 reporting tension variance.",
      "Dye house water usage down 5%.",
      "Shift A efficiency at 92%."
    ],
    alerts: [
      "Humidity critical in Zone B.",
      "Maintenance required: Stenter 1."
    ]
  };
}
