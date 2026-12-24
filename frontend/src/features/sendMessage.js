import React from 'react'
import api from '../../utils/axios'

const sendMessage = async(payload) => {
  try {
    const {data}=await api.post("/api/agent/chat",payload)
    return data
  } catch (error) {
    console.log(`Send message frontend fail ${error}`)
    return null    
  }
}

export default sendMessage
