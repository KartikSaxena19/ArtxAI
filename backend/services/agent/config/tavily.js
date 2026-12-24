import { TavilySearch } from "@langchain/tavily";

export const searchTool = () => {
  const apiKey = process.env.TAVILY_API_KEY?.trim();

  if (!apiKey) {
    throw new Error("TAVILY_API_KEY is missing in environment");
  }

  return new TavilySearch({
    apiKey,
    maxResults: 5,
    topic: "general",
    includeImages: true,
  });
};