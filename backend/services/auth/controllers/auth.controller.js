import { randomUUID } from "node:crypto"
import { getAuth } from "firebase-admin/auth"
import { app } from "../config/firebase.js"
import User from "../model/user.model.js"
import redis from "../../../shared/redis/redis.js"

export const login = async (req, res) => {
    try {
        const { token } = req.body
        if (!token) {
            return res.status(400).json({ message: "Sign-in token is required" })
        }

        let decoded
        try {
            decoded = await getAuth(app).verifyIdToken(token)
        } catch (error) {
            console.error("Firebase token verification failed:", error)
            return res.status(401).json({ message: "Invalid or expired sign-in token" })
        }

        let user = await User.findOne({
            firebaseUid: decoded.uid
        })

        if (!user) {
            user = await User.create({
                firebaseUid: decoded.uid,
                name: decoded.name,
                email: decoded.email,
                avatar: decoded.picture
            })
        }

        const sessionId = randomUUID()

        //session is key
        await redis.set(`session-${sessionId}`,
            JSON.stringify({
                userId: user._id,
                name:user.name,
                email:user.email,
                avatar:user.avatar
            }),
            "EX", 7*24*60*60    //exp in 7 days in sec
        )   //redis connected by this

        res.cookie("session", sessionId, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 //in mili sec
        })

        return res.status(200).json(user)
    } catch (error) {
        console.error("User sign-in error:", error)
        return res.status(500).json({ message: `User sign-in error, ${error}` })
    }
}


//delete cookies and data in redis
export const logOut=async (req,res) => {
  try {
    const sessionId=req.cookies?.session
    await redis.del(`session-${sessionId}`)

    res.clearCookie("session")
    return res.status(200).json({message: "logout successfully"})
  } catch (error) {
    return res.status(200).json({message: `logout error, ${error}`})
  }
}
