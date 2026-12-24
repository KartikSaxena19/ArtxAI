import { ChatGroq } from "@langchain/groq"
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"

let groq
let gemini

function createGroq() {
  if (!groq) {
    groq = new ChatGroq({
      model: "openai/gpt-oss-120b",
      apiKey: process.env.GROQ_API_KEY,
    })
  }
  return groq
}

function createGemini() {
  if (!gemini) {
    gemini = new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      apiKey: process.env.GOOGLE_API_KEY,
    })
  }
  return gemini
}

export const getModel = async (agent) => {
  switch (agent) {
    case "coding":
      return createGemini()
    default:
      return createGroq()
  }
}