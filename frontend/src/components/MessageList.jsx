import React from 'react'
import { useSelector } from 'react-redux'
import MessageBubble from './MessageBubble'

const MessageList = () => {
    const {selectedConversation} = useSelector(state=>state.conversation)
    const {messages, loading} = useSelector(state=>state.message)
  return (
    <div className='flex-1 overflow-y-auto px-6 py-6 space-y-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden '>
      {messages.length==0 || !selectedConversation ? (
        <div className='h-full flex flex-col items-center justify-center gap-4 text-center'>
            <div className='flex flex-col gap-1.5'>
                <h1 className='text-[20px] text-slate-200 tracking-tight'>ArtxAI</h1>
                <p className='text-[15px] text-slate-400 tracking-tight'>How can i help you?</p>
                <p className='text-[13px] text-slate-600 max-w-[260px] leading-relaxed'>Ask me anything - code, ideas, explanations, or just a question</p>
            </div>
            <div className='flex flex-wrap justify-center gap-2 mt-1'>
                {["Explain Redis","Explain Redux","Explain System Design"].map((s)=>(
                    <button className='text-[12px] text-slate-400 bg-white/10 border  border-white/7 px-3 py-1.5 rounded-lg cursor-pointer '>
                        {s}
                    </button>
                ))}
            </div>
        </div>
      ):(
        <div className='space-y-5'>
            {messages.map((msg,i)=>(
                <div key={msg?.id || i}>
                    <MessageBubble role={msg?.role} content={msg?.content} images={msg?.images || []}/>
                </div>
            ))}
            {loading && (
                <div className="flex justify-start">
                    <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-transparent text-[13px] text-slate-300">
                        {/* <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" /> */}
                        <span className="animate-pulse">Analyzing...</span>
                    </div>
                </div>
            )}
        </div>
      ) }
    </div>
  )
}

export default MessageList
