
import {io,Socket} from 'socket.io-client'

interface ClienttoServerEvents { 

     join_room:(roomId:string)=>void
}

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000";

export const socket :Socket<ClienttoServerEvents> =  io(
 SOCKET_URL,{
    autoConnect:false,
    withCredentials:true
 }
)