
import { GoogleGenAI } from "@google/genai";
import { Property } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY for Gemini is not set. Feature will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateActivitySuggestions = async (property: Property): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("ميزة اقتراح الأنشطة غير متاحة حاليًا.");
  }

  const prompt = `
    أنت خبير سياحي في الكويت. اقترح 5 أنشطة ممتعة ومناسبة يمكن القيام بها بالقرب من عقار بالمواصفات التالية. اجعل الاقتراحات قصيرة وفي نقاط.

    - نوع العقار: ${property.category}
    - مخصص لـ: ${property.type}
    - الموقع: ${property.location}, الكويت

    مثال على الرد:
    - زيارة الشاطئ القريب للسباحة والاسترخاء.
    - تجربة أحد المطاعم المحلية الشهيرة.
    - استئجار دراجات والتجول في المنطقة.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error generating suggestions:", error);
    return "عذرًا، لم نتمكن من إنشاء اقتراحات في الوقت الحالي.";
  }
};
