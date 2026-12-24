import React, { useEffect } from "react";
import { Coins, LogOut, MessageSquare, PanelLeftIcon, PanelRight, PenSquare, Plus, User } from "lucide-react";
import { useState } from "react";
import { getConversations } from "../features/getConversations";
import { useDispatch, useSelector } from "react-redux";
import { setConversations, addConversation, setSelectedConversation } from "../redux/conversationSlice";
import { createConversation } from "../features/createConversaiton";
import logOut from "../features/logOut";
import { setUserdata } from "../redux/userSlice";
import { setMessages } from "../redux/messageSlice";
const Sidebar = () => {
    const [collapsed, setCollapsed]=useState(false)
    const {conversations, selectedConversation} = useSelector(state=>state.conversation)
    const {userData} = useSelector(state=>state.user)
    const [imageError, setImageError] = useState(false)
    
    const dispatch=useDispatch()
    useEffect(() => {
      const getConv=async()=>{
        const data = await getConversations()
        dispatch(setConversations(data))
      }
    getConv()
    }, [userData?._id])

    const handleCreateConversation=async () => {
      const data = await createConversation()
      dispatch(addConversation(data))
    }

const handleNewChat = () => {
  dispatch(setSelectedConversation(null));
  dispatch(setMessages([]));
};


    if(collapsed){
    return (
      <>
        <div className="hidden lg:flex flex-col items-center w-[56px] h-screen bg-[#0d0f14] border-r border-white/6 py-4 gap-1 shrink-0">


        {/* set collabsed false */}
        <button className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-white duration-150 bg-transparent border-none cursor-pointer mb-1" onClick={()=>setCollapsed(false)}>
          <PanelRight/>
        </button>


{/* create conversation */}
        <button className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-white duration-150 bg-transparent border-none cursor-pointer mb-1" onClick={handleNewChat}>
          <Plus size={17}/>
        </button>


        {/* chats/conversation */}
        <div className="flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {conversations.map((conv,i)=>{
        const isActive=selectedConversation?._id==conv?._id
        return (
          <div key={i} onClick={()=>{dispatch(setSelectedConversation(conv))}} className={`flex items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150 hover:bg-gray-900 ${isActive ? "bg-indigo-500/10 border-indigo-500/18"
          : "bg-transparent border-transparent"
          }`}>
            <div className={`flex items-center justify-center shrink-0 w-[20px] h-[20px]  rounded-lgborder transition-colors duration-150 hover:bg-gray-900 ${isActive ? "bg-indigo-500/15 border-indigo-400"
          : "bg-white/5 text-slate-500"
          }`}>

            <MessageSquare size={13}/>
            </div>
            
          </div>
        )
      })}
    </div>


    {/* profile photo */}
    <div className="mx-2.5 h-auto bg-white/6">
      <div className="px-3.5 py-3.5">
        {userData ? (
          <div className="flex items-center justify-center gap-2.5 cursor-pointer rounded-xl px-3 py-2.5  transition-colors duration-150">
            <div className="relative shrink-0">
              {
                (userData?.avatar && !imageError)? <img className="w-9 h-9 rounded-[10px] object-cover border-2 border-gray-500/25" src={userData?.avatar} alt={"image"} onError={()=>{setImageError(true)}} />
                :
                <div className="w-9 h-9 rounded-[10px] bg-white/6 flex items-center justify-center">
                  <User size={15} className="text-slate-400"/>
                </div>
              }
            </div>
          </div>
        ) 
          : (
          <button className="w-full flex items-center justify-center gap-2 text-sm font-medium text-slate-200 bg-white/5 border-white/8 rounded-xl py-[11px] cursor-pointer hover:text-white duration-150">Login</button>)}
      </div>
      </div>
          </div>      
      </>
    );
  }


    
  return (
    <div className="fixed lg:static inset-y-0 left-0 z-50 w-[270px] h-screen shrink-0 bg-[#0d0f14] border-r border-gray-600/30 ">
      <div className="flex flex-col h-full">
        
        {/* header */}
        <div className=" flex items-center gap-2.5 px-4 py-4 border-b border-white/40">
          <div className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/50 transition-colors duration-150 bg-transparent border-none cursor-pointer"
          onClick={() => {setCollapsed(true)}}>
            <PanelLeftIcon />
          </div>
          <span className="text-[16px] font-semibold text-slate-100 tracking-tight flex-1">
            ArtxAI
          </span>
          <span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full tracking-wide">
            free
          </span>
          <button className="flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 bg-transparent border-none cursor-pointer" onClick={handleNewChat}>
            <PenSquare size={14}/>
          </button>
        </div>

        {/* new chat */}
        <div className="px-4 pt-4 pb-1">
            <button className="flex w-full items-center justify-center gap-2 text-sm font-medium text-white bg-gray-800 rounded-xl py-[10px] cursor-pointer" onClick={handleNewChat}>
                <Plus size={15}/>
                New Chat
            </button> 
        </div>

      {conversations.length==0 ? <div className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-slate-600">
        No coversation
        </div>
        :(
          <div className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-slate-600">
            Recents
          </div>
        )
    }

    {/* chats */}
    <div className="flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {conversations.map((conv,i)=>{
        const isActive=selectedConversation?._id==conv?._id
        return (
          <div key={i} onClick={()=>{dispatch(setSelectedConversation(conv))}} className={`flex items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150 hover:bg-gray-900 ${isActive ? "bg-indigo-500/10 border-indigo-500/18"
          : "bg-transparent border-transparent"
          }`}>
            <div className={`flex items-center justify-center shrink-0 w-[28px] h-[28px]  rounded-lgborder transition-colors duration-150 hover:bg-gray-900 ${isActive ? "bg-indigo-500/15 border-indigo-400"
          : "bg-white/5 text-slate-500"
          }`}>

            <MessageSquare size={13}/>
            </div>
            <span className={`texxt-[13px] font-medium:truncate ${isActive? "text-slate-100" : "text-slate-300 "}`}>
              {conv.title || "New Chat"}
            </span>
          </div>
        )
      })}
    </div>


    {/* footer */}
      <div className="mx-2.5 h-auto bg-white/6">
      <div className="px-3.5 py-3.5">
        {userData ? (
          <div className="flex items-center gap-2.5 cursor-pointer rounded-xl px-3 py-2.5  transition-colors duration-150">
            <div className="relative shrink-0">
              {
                (userData?.avatar && !imageError)? <img className="w-9 h-9 rounded-[10px] object-cover border-2 border-gray-500/25" src={userData?.avatar} alt={"image"} onError={()=>{setImageError(true)}} />
                :
                <div className="w-9 h-9 rounded-[10px] bg-white/6 flex items-center justify-center">
                  <User size={15} className="text-slate-400"/>
                </div>
              }
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13.5px] font-semibold text-slate-100 truncate ">{userData?.name || "user"}</p>
              <p className="text-[11px] text-slate-600 mt-px "> {"Free Plan"} </p>
            </div>
            <div className="flex gap-1">
              <button className="flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent text-yellow-600 cursor-pointer hover:text-white transition-all duration-150">
                <Coins size={16}/>
              </button>
              <button className="flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent hover:text-white transition-all duration-150 text-slate-600 cursor-pointer" onClick={()=>{
                logOut();
                dispatch(setUserdata(null))
                }}>
                <LogOut size={16}/>
              </button>
            </div>
          </div>
        ) 
          : (
          <button className="w-full flex items-center justify-center gap-2 text-sm font-medium text-slate-200 bg-white/5 border-white/8 rounded-xl py-[11px] cursor-pointer hover:text-white duration-150">Login</button>)}
      </div>
      </div>

      </div>

      
    </div>
  );

  
  
};

export default Sidebar;
