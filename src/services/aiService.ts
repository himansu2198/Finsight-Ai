import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function askGemini(message: string, context: any) {
  const res = await axios.post(`${API_URL}/api/ai/chat`, {
    message,
    context,
  });

  return res.data.reply;
}
