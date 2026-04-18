import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

// Initialize Gemini SDK
// Note: Ensure process.env.GEMINI_API_KEY is configured in your .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "fallback_key");

/**
 * Service to parse a meal string and return structured macro JSON
 * @param {string} rawInput e.g. "I ate 2 eggs and a slice of toast"
 * @returns {Promise<Object>} { calories, protein, carbs, fats }
 */
export const parseMealInput = async (rawInput) => {
  // Define strict JSON schema so Gemini MUST return this exact structure
  const responseSchema = {
    type: SchemaType.OBJECT,
    properties: {
      calories: {
        type: SchemaType.NUMBER,
        description: "Total calories for the food consumed",
      },
      protein: {
        type: SchemaType.NUMBER,
        description: "Total protein in grams",
      },
      carbs: {
        type: SchemaType.NUMBER,
        description: "Total carbohydrates in grams",
      },
      fats: {
        type: SchemaType.NUMBER,
        description: "Total fat in grams",
      },
    },
    required: ["calories", "protein", "carbs", "fats"],
  };

  // We use gemini-1.5-pro or flash depending on needs. Flash is faster for JSON matching.
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    // Force the model to output JSON that strictly matches our schema
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
    },
  });

  const prompt = `
    You are an expert sports nutritionist. 
    Analyze the following meal strictly for its macronutrients.
    Meal: "${rawInput}"
  `;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Parse the strict JSON string returned by Gemini
    const macros = JSON.parse(responseText);
    
    return macros;
  } catch (error) {
    console.error("AI Service Error:", error);
    throw new Error("Failed to parse meal data from AI");
  }
};
