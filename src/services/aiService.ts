import { GoogleGenAI, Type } from "@google/genai";
import { PRODUCTS } from "../data";
import { DishIngredient } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getIngredientsForDish(dishName: string): Promise<DishIngredient[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `List the essential grocery ingredients needed to make ${dishName}. 
      Return only a JSON array of objects with "name" and "quantity" fields. 
      Example: [{"name": "Basmati Rice", "quantity": "500g"}, {"name": "Chicken Breast", "quantity": "500g"}]`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              quantity: { type: Type.STRING }
            },
            required: ["name", "quantity"]
          }
        }
      }
    });

    const ingredients: { name: string; quantity: string }[] = JSON.parse(response.text || "[]");
    
    // Map AI ingredients to our product catalog
    return ingredients.map(ing => {
      const match = PRODUCTS.find(p => 
        p.name.toLowerCase().includes(ing.name.toLowerCase()) || 
        ing.name.toLowerCase().includes(p.name.toLowerCase())
      );
      return {
        ...ing,
        productId: match?.id
      };
    });
  } catch (error) {
    console.error("AI Error:", error);
    return [];
  }
}
