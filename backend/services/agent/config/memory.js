//it's the memory of my llm we will store this  memory in the redis not in any database as we can acess and remove it when needed simply

import redis from "../../../shared/redis/redis.js"
import { getMessages } from "../utils/getMessages.js"


export const getMemory =async (conversationId) => {
    const key = `messages-${conversationId}`
    const cached=await redis.get(key)
    if(cached){
        return JSON.parse(cached)
    }
    
    const messages=await getMessages(conversationId)
    //1hr mai memory delete redis se
    await redis.set(key,JSON.stringify(messages), "EX",24*60*60)

    return messages
}

export const addMessage=async(conversationId, role, content)=>{
    const key = `messages-${conversationId}`
    const rawMessages=await redis.get(key)
    const messages=rawMessages?JSON.parse(rawMessages):[]
    messages.push({
        role,content
    })

    if(messages.length>20){
        messages.shift()
    }

    await redis.set(key, JSON.stringify(messages))
}