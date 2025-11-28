import { GoogleGenAI } from "@google/genai";

// Initialize the client with the API Key from the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askGeminiTutor = async (
  prompt: string, 
  history: { role: string; parts: { text: string }[] }[] = []
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: `
          你是一位友善且知識淵博的電腦科學導師，專門教授「數字系統」（二進位、八進位、十進位、十六進位）。
          你的目標是用簡單易懂、循序漸進的方式（類似對 12 歲學生的教學風格）來解釋概念。
          請使用繁體中文回答。
          如果用戶問到數學計算，請展示計算步驟。
          保持回答簡潔，不要長篇大論，鼓勵用戶嘗試。
        `,
        temperature: 0.7,
      },
      history: history
    });

    const result = await chat.sendMessage({ message: prompt });
    return result.text || "抱歉，我現在無法回答，請稍後再試。";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "連線發生錯誤，請檢查網路或 API Key 設定。";
  }
};

export const generateQuizQuestion = async (difficulty: 'easy' | 'medium' | 'hard'): Promise<string> => {
  try {
     const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `生成一個關於數字系統轉換的${difficulty}難度選擇題。
      格式必須是純 JSON，不要有 markdown 標記。
      JSON 結構: { "question": "題目描述", "options": ["A", "B", "C", "D"], "answer": "正確選項的索引(0-3)", "explanation": "簡短解釋" }`,
      config: {
        responseMimeType: "application/json"
      }
    });
    return response.text || "{}";
  } catch (e) {
    console.error(e);
    return "{}";
  }
}