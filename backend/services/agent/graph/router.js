import { getModel } from "../config/llmModels.js"

export const router= async (state) => {
    if(state.agent && state.agent!=="auto") {
        return {
        ...state,
        agent: state.agent
    }
    }
    const llm = await getModel("router")
    const prompt=`
    You are an agent router.
    Available agents:-
     - chat
     - search
     - ppt
     - pdf
     - coding
     - vision (image generation)

    Rules:
     - chat:-
      - GEneral conversation,
      - explanation,
      - learning,
      - questions
     
     - search:-
      - current events,
      - latest information,
      - news,
      - recent developments,
      - internet lookup
     
     - coding:-
      - Generate Code,
      - Debug code,
      - build projects,
      - architecture,
      - api design
     
     - pdf:-
      - Question about generate PDFs or document context
     
     - ppt:-
      - Questions about generate PPT or ppt context

     - vision:-
      - Only genereate the image 

    Return ONLY one word:
    chat
    search
    coding
    ppt
    pdf
    vision

    User Query:
    ${state.prompt}
    `
    const response = await llm.invoke(prompt)
    // console.log(response)
    return {
        ...state,
        agent: response.content.trim().toLowerCase()
    }
}
