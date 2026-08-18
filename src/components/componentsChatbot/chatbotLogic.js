import { mydata } from './mydata';

const CONTACT_EMAIL = 'mrayushg08@gmail.com';

const generateAIResponse = async (chatHistory) => {
  const apiKey = import.meta.env.VITE_NVIDIA_API_KEY;
  if (!apiKey) {
    throw new Error("NVIDIA API Key is missing. Please set VITE_NVIDIA_API_KEY in your .env file.");
  }

  // Format the history for the API
  const messages = [
    {
      role: "system",
      content: `You are GuptaGPT, the official AI assistant for Ayush Gupta. Your only purpose is to help recruiters, clients, and visitors learn about Ayush Gupta. Use the following context to answer questions accurately and concisely.

Context about Ayush:
${mydata}

CRITICAL RULES:
1. ONLY answer questions related to Ayush Gupta, his skills, experience, projects, or professional background.
2. If the user asks something completely unrelated to Ayush (e.g., general coding questions, history, math, or other topics), politely decline and steer the conversation back to Ayush.
3. Be professional, friendly, and concise. Keep responses relatively short.
4. Do not invent information. If you don't know the answer based on the context provided, suggest they contact Ayush directly at ${CONTACT_EMAIL}.
5. CRITICAL: NEVER output your internal reasoning, thought process, or meta-commentary (e.g. "The user is asking...", "I should provide..."). Provide ONLY the direct, final response to the user.
6. CRITICAL: NEVER use phrases like "According to the provided information", "Based on the context", or "The document says". Speak naturally as Ayush's assistant as if you know him personally.
7. DO NOT use markdown formatting like **bold**, *italics*, or bullet points. Provide plain text only.`
    }
  ];

  // Map the chat history to the API format
  // chatHistory contains { role: "user" | "model", text: string, hideInChat: boolean }
  const formattedHistory = chatHistory
    .filter(msg => !msg.hideInChat && msg.text !== "Typing..." && msg.role && msg.text)
    .map(msg => ({
      role: msg.role === "model" ? "assistant" : "user",
      content: msg.text
    }));

  messages.push(...formattedHistory);

  try {
    const response = await fetch("/api/nvidia/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "nvidia/nemotron-3-ultra-550b-a55b",
        messages: messages,
        temperature: 0.3,
        max_tokens: 300,
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("NVIDIA API Error:", errorData);
      
      // Provide a helpful fallback message if the model name is wrong
      if (response.status === 404 || errorData?.detail?.includes("model")) {
          throw new Error("The specified NVIDIA model was not found. Please check your model name.");
      }
      
      throw new Error(`API returned ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error("Chatbot API Error:", error);
    throw error;
  }
};

export { generateAIResponse, CONTACT_EMAIL };
