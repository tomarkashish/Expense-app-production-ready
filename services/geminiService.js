const { GoogleGenAI } = require("@google/genai");

exports.getCategory = async (description) => {

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
  });

  const prompt = `
Classify this expense into ONE category:

Food
Travel
Shopping
Bills
Entertainment
Health
Education
Other

Expense: ${description}

Return only category name.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt
  });

  return response.candidates[0].content.parts[0].text.trim();
};