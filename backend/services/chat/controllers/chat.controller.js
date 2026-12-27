import Conversation from "../models/conversation.model.js"
import Message from "../models/message.model.js"

export const createConversaiton= async (req,res) => {
    try {
        const userId=req.headers["x-user-id"]
        console.log(userId)

        const conversation=await Conversation.create({
            userId:userId
        })
        return res.status(200).json(conversation)

    } catch (error) {
        return res.status(500).json({message: `createConversation error, ${error}`})
    }
}


export const getConversaitons= async (req,res) => {
    try {
        const userId=req.headers["x-user-id"]
        console.log(userId)

        const conversation=await Conversation.find({
            userId:userId
        }).sort({updatedAt:-1})
        return res.status(200).json(conversation)
        
    } catch (error) {
        return res.status(500).json({message: `getConversations error, ${error}`})
    }
}

export const updateConversaiton= async (req,res) => {
    try {
        const {id, title}= req.body

        const conversation=await Conversation.findByIdAndUpdate(id,{
            title
        })
        return res.status(200).json(conversation)
        
    } catch (error) {
        return res.status(500).json({message: `updateConversations error, ${error}`})
    }
}

export const saveMessage=async (req,res) => {
    try {
        const {conversationId, role, content, images, artifacts}=req.body
        const message= await Message.create({
            conversationId,
            content,
            role,
            images,
            artifacts
        })
        return res.status(200).json(message)
    } catch (error) {
        return res.status(500).json({message: `saveMessage error, ${error}`})
        
  }
}

export const getMessages=async (req,res) => {
    try {
        const messages= await Message.find({
            conversationId: req.params.conversationId,
        })
        return res.status(200).json(messages)
    } catch (error) {
        return res.status(500).json({message: `getMessages error, ${error}`})    
  }
}


