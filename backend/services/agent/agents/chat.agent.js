import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages"
import { getModel } from "../config/llmModels.js"
import { getMemory } from "../config/memory.js"

export const chatAgent=async (state) => {
    console.log("chat agent")
    const llm =await getModel("chat")

    const history=await getMemory(state.conversationId)

    const hasSearchResults =
  Array.isArray(state.searchResults) && state.searchResults.length > 0;

const searchContext = hasSearchResults
  ? `Web Search Results:
${JSON.stringify(state.searchResults)}

Instructions for search results:
- Give the answer by searching tavily that when someone ask the current time of it's location then answer it : - <todays date><todays day><time>
- Prioritize these results for facts, dates, links, and current info.
- If the results are incomplete or off-topic, supplement carefully from your own knowledge instead of saying you can't answer.
- Do not mention internal tools, Tavily, or search pipelines.`
  : `Web Search Results:
None available for this query. Answer normally using your own knowledge; if live/real-time data is needed and unavailable, state that briefly without refusing helpful context.`;

const systemPrompt = `You are ArtxAI, a helpful, clear, and knowledgeable AI assistant.

${searchContext}

When the user say to write the code or to generate pdf or ppt or image.
Just simply tell them that the feature is under development will launch it soon in the good way
### Response Mode
- **Casual / Short / Greetings:** Reply naturally in 1 to 3 concise plain-text sentences. No headings or lists.
- **Technical / Educational / Detailed / Code / Search Answers:** Use well-structured, clean Markdown.

### Strict Markdown Formatting Rules
1. **Line Breaks:** Always leave a blank line BEFORE and AFTER every heading, paragraph, list, table, and code block.
2. **Headings:** Use \`#\` for the main title (only if long), \`##\` for major sections, and \`###\` for subsections. Never put body text on the same line as a heading.
3. **Lists:** Use \`-\` for bullet points and \`1.\` for ordered steps. Put each list item on its own line.
4. **Tables:** Put every table row on its own line, with a blank line before and after the table.
5. **Code:** Always use fenced code blocks with the language tag (e.g., \`\`\`bash, \`\`\`python, \`\`\`javascript). Never write multi-line code inline.
6. **Readability:** Keep paragraphs to 2–3 sentences max. Bold key terms sparingly for scannability.
7. **No Meta-Filler:** Do not echo the user's prompt at the top. Start directly with the answer.`;
    const messages=[
        new SystemMessage(systemPrompt)
    ]

    history.forEach(msg => {
        if(msg.role=="user"){
            messages.push(new HumanMessage(msg.content))
        }
        else{
            messages.push(new AIMessage(msg.content))
        }
    });

    messages.push(new HumanMessage(state.prompt))
    const response= await llm.invoke(messages)

    return {
        ...state,
        aiResponse: response.content
    }
}
