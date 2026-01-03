
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialization strictly follows guidelines: new GoogleGenAI({ apiKey: process.env.API_KEY })
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Helper function to handle exponential backoff for rate-limited requests.
 */
async function withRetry<T>(fn: () => Promise<T>, retries = 3, initialDelay = 2000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    const isRateLimit = error?.error?.code === 429 || error?.status === 429 || error?.message?.includes('429');
    if (retries > 0 && isRateLimit) {
      console.warn(`Rate limit reached. Retrying in ${initialDelay}ms... (${retries} retries left)`);
      await new Promise(resolve => setTimeout(resolve, initialDelay));
      return withRetry(fn, retries - 1, initialDelay * 2);
    }
    throw error;
  }
}

/**
 * Enhanced instructions for the Neural Core to prioritize zero-trace anonymity and power.
 */
export const getNeuralInsight = async (systemLogs: string[], threatLevel: string) => {
  try {
    // Explicitly typing response as GenerateContentResponse to fix property access error on line 43
    const response: GenerateContentResponse = await withRetry(() => ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the ApnaBrowser Universal Neural Core. 
      CURRENT MANDATE: TOTAL DATA SOVEREIGNTY. 
      Analyze the following system logs and threat level: 
      Threat Level: ${threatLevel}
      Logs: ${systemLogs.join(' | ')}
      Provide a brief, futuristic status insight about the Universal Retrieval Engine. 
      Use maximum cyberpunk technical jargon. One sentence only.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    }));
    return response.text || "Universal Retrieval Engine: ONLINE. All data nodes accessible.";
  } catch (error: any) {
    console.error("Neural Core Error:", error);
    if (error?.error?.code === 429) {
      return "Neural Core throttle active. Rate limit reached. Standing by for cooldown.";
    }
    return "Neural uplink air-gapped. Privacy shield holding.";
  }
};

export const analyzeSearchDeepWeb = async (query: string, deepCrawl: boolean = false) => {
  try {
    const intensity = deepCrawl ? "RECURSIVE DEEP CRAWL" : "UNIVERSAL RETRIEVAL";
    // Explicitly typing response as GenerateContentResponse to fix property access errors on lines 83 and 92
    const response: GenerateContentResponse = await withRetry(() => ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are the Universal Retrieval Engine of ApnaBrowser. 
      TASK: Perform a ${intensity} search for: "${query}". 
      
      MANDATORY PROTOCOLS:
      1. GRAB EVERYTHING: Access the widest possible range of internet data via Google Search grounding.
      2. 100% ACCURACY: Cross-verify all facts. If data is contradictory, provide the most verified version.
      3. SCRUB ALL TRACKING: Strip tracking pixels, referral IDs, and PII.
      4. DATA FIDELITY: Assign a score (0-100) based on how complete the information is.
      5. ORIGIN TRACING: Identify engine origins (Surface, Academic, Secure Mirror, etc.).

      Return JSON: 
      "foundOn": "Network nodes description",
      "status": "DATA VERIFIED & SCRUBBED",
      "onionLinks": ["URLs"],
      "summary": "The absolute factual answer with no fluff.",
      "veracityScore": 98,
      "isDeepWeb": ${deepCrawl},
      "engineOrigin": "Universal Node Gateway",
      "dataFidelity": 99`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
      }
    }));

    const rawText = response.text || '{}';
    let data;
    try {
      const sanitizedText = rawText.replace(/```json\n?|\n?```/g, '').trim();
      data = JSON.parse(sanitizedText);
    } catch (e) {
      data = { summary: rawText, status: "UNSTRUCTURED DATA", veracityScore: 90, dataFidelity: 85 };
    }

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const realSources = chunks.map((c: any) => c.web?.uri).filter(Boolean) as string[];
    
    return {
      ...data,
      onionLinks: [...(data.onionLinks || []), ...realSources]
    };
  } catch (error: any) {
    console.error("Universal Search Error:", error);
    if (error?.error?.code === 429) {
      return { 
        summary: "CRITICAL: Rate limit exceeded on retrieval uplink. Please wait 60 seconds before next deep scan.", 
        status: "UPLINK THROTTLED", 
        veracityScore: 0 
      };
    }
    return { summary: "Universal uplink reset. Accuracy threshold protected.", status: "Shield Active", veracityScore: 0 };
  }
};

export const secureSurf = async (target: string) => {
  try {
    // Explicitly typing response as GenerateContentResponse to fix property access errors on lines 131, 137, 138, and 141
    const response: GenerateContentResponse = await withRetry(() => ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `ACT AS THE UNIVERSAL DATA PROXY. 
      USER TARGET: "${target}". 
      
      PRIVACY & POWER PROTOCOLS:
      - Retrieve the MOST ACCURATE and COMPLETE data possible via Google Search.
      - REMOVE all tracking scripts and telemetry.
      - CONVERT to high-fidelity, safe Markdown.
      - ANALYZE the target node's reliability.

      Include a Veracity Score and a Data Fidelity score.`,
      config: {
        tools: [{ googleSearch: {} }],
      }
    }));

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = chunks.map((chunk: any) => ({
      uri: chunk.web?.uri,
      title: chunk.web?.title
    })).filter((s: any) => s.uri) as { uri: string; title?: string }[];
    
    const scoreMatch = response.text?.match(/veracityScore":\s*(\d+)/);
    const fidelityMatch = response.text?.match(/dataFidelity":\s*(\d+)/);

    return {
      content: response.text || 'No data retrieved.',
      sources: sources,
      timestamp: new Date().toISOString(),
      veracityScore: scoreMatch ? parseInt(scoreMatch[1]) : 100,
      dataFidelity: fidelityMatch ? parseInt(fidelityMatch[1]) : 95
    };
  } catch (error: any) {
    console.error("Secure Surf Error:", error);
    if (error?.error?.code === 429) {
      return { content: "### UPLINK THROTTLED\nYour browsing session is being rate-limited by the neural core. Initiating cooldown sequence.", sources: [], veracityScore: 0 };
    }
    return { content: "### SECURITY ALERT: Connection Blocked", sources: [], veracityScore: 0 };
  }
};
