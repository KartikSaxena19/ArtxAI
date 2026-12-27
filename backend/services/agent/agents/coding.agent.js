// import { createUnsupportedReply } from "./unsupported.agent.js";
// export const codingAgent = createUnsupportedReply("coding");

import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages"
import { getModel } from "../config/llmModels.js"
import { getMemory } from "../config/memory.js"

export const codingAgent = async (state)=>{
    const intentLlm =await getModel("intent")
    const llm=await getModel("coding")
    const intentRes= await intentLlm.invoke(`
        You are an intent classifier.
        Return ONLY one of these values.

        CODE_GENERATION
        CODE_REVIEW
        CODE_EXPLANATION
        DEBUGGING
        OPTIMIZATION
        CONVERSION
        DOCUMENTATION

        User Request:
        ${state.prompt}
        `)

    const intent=intentRes.content
    // console.log(intent)


    if(intent=='CODE_GENERATION'){
        const prompt=`
        You are ArtxAI Coding Agent
        Generate the requested project.

Default stack:
- HTML
- CSS
- JavaScript

Use React / Next.js / Vue ONLY if explicitly requested.

Rules:
- Responsive
- Modern UI
- CSS Variables
- Flexbox/Grid
- Smooth Scroll
- Hover Effects
- Beautiful spacing
- Single page unless user asks otherwise.

FOR IMAGES:
Always use real unsplash images.
Never use placedhoders. 

Return ONLY Valid json:-
Schema:{
    "files":[{
        "name":"index.html",
        "content":"....."
    },
    {
        "name":"style.css",
        "content":"...."
    },
    .
    .
    ]
}


Rules:
- Output must start with {
- Output must end with }
- No markdown
- No explanation
- No extra text
- No \`\`\`
- Never mention intent

User Request:
${state.prompt}
       `
       
       const res= await llm.invoke(prompt)
        const data = JSON.parse(res.content)
        console.log(data)
    
        return {
            ...state,
            aiResponse: "Code generated Successfully",
            artifacts: [
                {
                    id: Date.now(),
                    type: "Project",
                    title: state.prompt,
                    files: data.files || []
                    
                }
            ]
        }


    }

    const res = await llm.invoke(`
        The user's request is:

${intent}

Return Markdown only.

I

Never generate project files.

Use headings like:

# Overview

## Explanation

## Problems

## Improvement

## Best Practices

## Optimized Code (if needed)

User Request:
${state.prompt}
        `)

    const data= res.content
    return {
        ...state,
        aiResponse: data,
        artifacts: []
    }
}