import redis from "../../shared/redis/redis.js"

//this middleware is created that when the user refreshes the page the data doesnot clear but it fetches from redis
const protect=async (req,res,next) => {
  try {
    const sessionId=req.cookies?.session
    if(!sessionId){
        return res.status(400).json({message:"Unauthorized"})
    }

    const session = await redis.get(`session-${sessionId}`)
    if(!session){
        return res.status(400).json({message:"Session expired"})
    }

    //in req body we created user key in which the session is stored we should parse it as because the session is in string
    req.user=JSON.parse(session)
    next()

  } catch (error) {
    return res.status(500).json({message:`Protect error, ${error.message}`})
  }
}

export default protect