import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"
dotenv.config()
import cors from "cors"
import cookieParser from "cookie-parser"
import protect from "./middleware/auth.middleware.js"
import getCurrentUser from "./controllers/user.controller.js"
import { proxyWithHeader } from "./utils/proxyWithHeader.js"
import morgan from "morgan" //to check which api is called

const port=process.env.PORT

const app=express()
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))
app.use(morgan("dev"))
app.use(cookieParser())
app.use("/api/auth", proxy(process.env.AUTH_SERVICE))   //establish connection b/w gateway and serive/auth
app.use("/api/chat", protect, proxyWithHeader(process.env.CHAT_SERVICE))   //establish connection b/w gateway and serive/chat
app.use("/api/agent", protect, proxy(process.env.AGENT_SERVICE))   //establish connection b/w gateway and serive/agent

app.get("/api/me", protect, getCurrentUser)
app.get("/",(req, res) => {
    res.json({message:"Hello from gateway"})
}
)


app.listen(port,() => {
  console.log(`gateway started at ${port}`)
}
)