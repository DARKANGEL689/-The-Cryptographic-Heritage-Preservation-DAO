import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });
export const analyzeArtifactDescription = async (description: string): Promise<{
  summary: string;
  significance: string;
  tags: string[];
  threatAssessment: string;
}> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze the following description of a cultural heritage site provided by a preservationist. 
      Identify the site's historical significance, potential threats, and generate 3-5 relevant metadata tags.
      
      Description: "${description}"
      
      Return the result in JSON format with keys: summary, significance, tags (array of strings), threatAssessment.`,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) return { summary: "Analysis failed", significance: "Unknown", tags: [], threatAssessment: "Unknown" };
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      summary: "Could not analyze artifact.",
      significance: "Manual review required.",
      tags: ["Pending"],
      threatAssessment: "Unknown"
    };
  }
};

export const generateGovernanceSummary = async (proposals: any[]): Promise<string> => {
  try {
      // Mocking a governance summarization
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Summarize the current voting activity for the DAO based on these proposals: ${JSON.stringify(proposals)}. Keep it brief and professional, focusing on the most critical sites.`,
    });
    return response.text || "No active governance summary available.";
  } catch (e) {
      return "Governance system active. Multiple proposals pending review.";
  }
}
