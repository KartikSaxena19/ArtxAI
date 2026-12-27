import { ChatGroq } from "@langchain/groq"
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"
import { ChatOpenRouter } from "@langchain/openrouter";


let groq
let gemini
let open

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
      model: "gemini-3.8-flash",
      apiKey: process.env.GOOGLE_API_KEY,
    })
  }
  return gemini
}
function createOpenRouter() {
  if (!open) {
    open = new ChatOpenRouter({
      model: "nvidia/nemotron-3.5-super-vl:free",
      apiKey: process.env.OPENROUTER_API_KEY,
      maxtocker: 2500,
      temperature: 0
    })
  }
  return open
}

export const getModel = async (agent) => {
  switch (agent) {
    case "coding":
      return createOpenRouter()
    case "vision":
      return createGemini()
    default:
      return createGroq()
  }
}