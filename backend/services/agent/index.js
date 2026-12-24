import dotenv from "dotenv"
import express from "express"
import connectDb from "./config/db.js"
import router from "./routes/agent.routes.js"

dotenv.config()
const port=process.env.PORT

const app=express()
app.use(express.json())

app.use("/", router)

app.listen(port,() => {
  console.log(`agent started at ${port}`)
  connectDb()
}
)