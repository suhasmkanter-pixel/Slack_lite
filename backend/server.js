import express from 'express'
import cors from 'cors'
import { supabase } from './libclient/supabaseclient.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { Authmiddleware } from './middleware/authmiddleware.js'
import cookieParser from 'cookie-parser'
import {Server} from "socket.io"
import {createServer} from 'http'
import cookie from 'cookie'
const PORT = 8001
const app = express()
const server  = createServer(app)
const io = new Server(server,{cors:{
   origin:"http://localhost:3000",
    credentials:true 
}})
app.use(cors({
  origin:"http://localhost:3000",
    credentials:true 
}
))
app.use(express.json())
app.use(cookieParser())


io.on("connection",async (socket)=>{
    const cookies = cookie.parse(
        socket.handshake.headers.cookie || ''
    )
    const values  = await jwt.decode(cookies.jwt_token)
    
           socket.join(`user:${values?.id}`)
    console.log( `user:${values?.id}`)
    socket.on("send_message", ({content,id}) => {
        // 2. Broadcast the message to ALL connected clients (including the sender)
    console.log()

    io.to([`user:${id}`, `user:${values?.id}`])
        .emit("receive_message", {
            text: `User (${socket.id.substring(0, 5)}...): ${content}`
        })
    })

    
 
    socket.on('disconnect',()=>{
        console.log("Disconnected")
    })
})
app.post("/auth/login", async (req, res) => {
    const { email, password } = req.body
    console.log(email,password)
    if (!email || !password) {
        return res.json({
            status: 404,
            message: "The values are missing ",
            success: false,
        })
    }
    try {
        const values = await supabase.from("users").select().eq("email", email)
        const user = values.data[0]
        const comparedpassword = await bcrypt.compare(password, user.password)
          if (values.success){
              
               const token  =     jwt.sign({
                id:user.id,
                username:user.username,
                email:user.email,
               },"suhasmk@#779",{
                    algorithm:"HS256",
                    expiresIn:'1h'
                   })
              
            res.cookie('jwt_token',token,{
                maxAge:60*60*60*1000,
                httpOnly:true,
                secure:false ,
                sameSite:"lax"
                
            })       
            return res.status(201).json({
                data:values,
                message:"The user is successfully logged in ",
            })
          }
    } catch (error) {
        return res.status(404).json({
            success: false,
            message: "Something is Wrong",
            errorMessage: error
        })
    }
})
app.post('/auth/register', async (req, res) => {
         const { username, email, password } = req.body
         console.log(username,email,password)
    if (!username || !email || !password) {
        return res.status(400).json({
            message: "The values are missing",
            success: false
        })
    }
try{
    const datas = await supabase.from('users').select("*").eq("email", email)
    if (datas.data.length == 0 ) {
        const hashedpassword = await bcrypt.hash(password, 10)
        const data = await supabase.from('users').insert(
            { username: username, email: email, password: hashedpassword }
        )
        return res.status(201).json({
            success: true,
            message: "The user is successfully logged in",
            data: data
        })
    }
    else {
        return res.status(400).json({
            message: "THe user is already present Please Login/Signin ",
            success: false
        })
    }
}catch(error){
    return res.status(500).json({
      message:"Something is Wrong",
      error:error
    })
}})

app.post("/auth/middleware",Authmiddleware,async  (req,res)=>{
    console.log(req.user)
    return res.status(201).json({
        user:req.user,
        message:"The user is Successfully authenticated",
        success:true
    })
})

app.get('/users',async(req,res)=>{

    try{
        let users = await supabase.from('users').select()
        if (users.data.length > 0 )  {
            
            return res.status(200).json({
             data:users.data,
             message:"the users",
             success:true  
        })}
    }catch(err){
          res.status(500).json({
            message:"Their is something Wrong",
            success:false
          })
    }
})


server.listen(PORT,(_,err)=>{
    console.log("The server is running:",PORT)
    if (err){
        console.log(err)
        return
    }
})