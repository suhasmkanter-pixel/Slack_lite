import express from "express";
import type{ Request, Response} from 'express';
import dotenv  from "dotenv";
import cors from "cors";
import authRoutes from './routes/authRoutes'
import workflowRoutes from './routes/workflowRoutes'
import emailRoutes from './routes/emailRoutes'
dotenv.config();
import { Server } from "socket.io";
import { createServer } from "http";
const app = express(); 
const httpServer = createServer(app)
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

app.use(express.json());

const io = new Server(httpServer,{
  cors:{
    origin:'http://localhost:3000',
    methods:["GET","POST"],
    credentials:true
  }
})
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.url}`);
  next();
});

app.use("/api/auth", authRoutes);
app.use('/api/workspace',workflowRoutes)
app.use('api/email',emailRoutes)
app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Server is running" });
});

httpServer.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});

export {io};
