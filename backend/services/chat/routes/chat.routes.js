import express from "express"
import { createConversaiton, getConversaitons, getMessages, saveMessage, updateConversaiton } from "../controllers/chat.controller.js"
const router=express.Router()

router.get("/create-conversation", createConversaiton)
router.get("/get-conversations", getConversaitons)
router.post("/update-conversation", updateConversaiton)
router.post("/save-message", saveMessage)
router.get("/get-messages/:conversationId", getMessages)

export default router