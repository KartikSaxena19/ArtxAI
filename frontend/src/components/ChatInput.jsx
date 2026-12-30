import { Code2, FileText, Globe, ImageIcon, MessageSquare, Mic, Paperclip, Presentation, Send, Zap } from 'lucide-react'
import React from 'react'
import { useState } from 'react'
import sendMessage from '../features/sendMessage'
import { useDispatch, useSelector } from 'react-redux'
import { addMessage, setArtifacts, setMessages, setLoading } from '../redux/messageSlice'
import { createConversation } from '../features/createConversaiton'
import { addConversation, setConvTitle, setSelectedConversation } from '../redux/conversationSlice'
import { updateConversaiton } from '../features/updateConversation'

const ChatInput = () => {
    const [value, setValue] = useState("")
    const {selectedConversation}=useSelector(state=>state.conversation)
    const [selectedAgent, setSelectedAgent] = useState("Auto")
    const {messages} = useSelector(state=>state.message)
    const dispatch=useDispatch()
    
    const handleSendMessage=async ()=>{
        let conversation=selectedConversation
        if(!selectedConversation){
            const conv=await createConversation()
            dispatch(setSelectedConversation(conv))
            dispatch(addConversation(conv))
            conversation=conv
        }

        if(conversation.title=="New Chat"){
            await updateConversaiton({id: conversation?._id, title: value.trim()})
            dispatch(setConvTitle({conversationId: conversation?._id, title: value.slice(0,40)}))
        }

        const payload={
            prompt: value.trim(),
            conversationId: conversation?._id,
            agent: selectedAgent.toLowerCase()
        }
        dispatch(addMessage({role: "user", content: value.trim()}))
        setValue("")
        dispatch(setLoading(true))
        const data = await sendMessage(payload)
        dispatch(setArtifacts(data.artifacts || []))
        dispatch(addMessage({role: "assistant", content: data?.answer, images: data?.images}))
        dispatch(setLoading(false))
        console.log(data)
    }

    const agents=[
        {
            id: "auto",
            icon: Zap,
            label:"Auto"
        },
        {
            id: "chat",
            icon: MessageSquare,
            label:"Chat"
        },
        {
            id: "coding",
            icon: Code2,
            label:"Coding"
        },
        {
            id: "pdf",
            icon: FileText,
            label:"PDF"
        },
        {
            id: "ppt",
            icon: Presentation,
            label:"PPT"
        },
        {
            id: "vision",
            icon: ImageIcon,
            label:"Vision"
        },
        {
            id: "search",
            icon: Globe,
            label:"Search"
        },
    ]
  return (
    <div className='w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/6 bg-gray-900'>
        <div className='flex flex-col gap-2 bg-white/3 border border-white/7 rounded-2xl px-4 pt-3.5 pb-3 hover:border-slate-500'>

        <div className='flex w-[80%] gap-2 pr-2 flex-wrap'>
            {agents.map((agent)=>{
                const isActive=selectedAgent===agent.label
                const Icon=agent.icon

                return (
                    <div onClick={()=>{setSelectedAgent(agent.label)}} className={`flex-shrink-0 inline-flex items-center gap-1.5
                     px-3 py-2 cursor-pointer rounded-full text-xs font-medium border translate-0
                     ${isActive ? "bg-white text-black":"text-white hover:bg-slate-600 bg-transparent"}
                     `}>
                    <Icon size={14} className={isActive? "text-black":"text-white"}/>
                    {agent.label}
                    </div>
                )
            })}
        </div>

        <textarea className='w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 mt-4 lodrel
         [scrollbat-width:none] [&:: -webkit-scrollbar]:hidden disabled:opacity-50 ' placeholder='Ask Me Anything' onChange={(e)=>setValue(e.target.value)} value={value} rows={3}/>

         <div className=' flex items-center justify-between'>
        {/* left side of text box */}
            <div className='flex items-center gap-1'>
                {/* hover:text-slate-100 */}
                <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-400  rounded-full bg-slate-800 cursor-not-allowed'>
                    <Paperclip size={16}/>
                </button>
                {/* hover:text-slate-100 */}
                <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 rounded-full bg-slate-800 cursor-not-allowed'>
                    <Mic size={16}/>
                </button>
            </div>

            {/* right side */}
            <button disabled={!value} className={`flex items-center justify-center w-8 h-8 rounded-lg
             border-none ${value.trim()?"cursor-pointer text-white":"cursor-not-allowed text-black"} translate-0 duration-150`} onClick={handleSendMessage}>
                <Send size={16}/>
            </button>
         </div>
        </div>

      
    </div>
  )
}

export default ChatInput
