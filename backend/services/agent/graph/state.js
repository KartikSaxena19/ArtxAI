//this is the state of the every node, every node had these information

import {Annotation} from "@langchain/langgraph"

export const agentState= Annotation.Root({
    prompt: Annotation(),
    aiResponse: Annotation(),
    agent: Annotation(),
    conversationId: Annotation(),
    searchResults: Annotation(),
    images: Annotation(),
    artifacts: Annotation()
})