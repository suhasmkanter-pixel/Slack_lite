'use client'

import { useEffect, useState } from "react"
import { socket } from '@/clients/socket'
import { useAuthStore } from "@/store/authstore"

function Dashboard({ users, setDirectUser, directUser }: any) {
  const [isConnected, setIsConnected] = useState<boolean>(false)
  const authstore = useAuthStore((state) => state.user)
  const [transport, setTransport] = useState<string>("N/A")
  const [receivedMessages, setReceivedMessages] = useState<string[]>([]) 
  const [inputbox, setInputbox] = useState<string>('')

  useEffect(() => {
    if (socket.connected) {
      onConnect()
    }

    function onConnect() {
      setIsConnected(true);
      setTransport(socket.io.engine.transport.name);

      socket.io.engine.on("upgrade", (transport) => {
        setTransport(transport.name);
      });
    }

    function onDisconnect() {
      setIsConnected(false)
      setTransport("N/A")
    }

    // FIX: Ensure you are correctly extracting 'text' from the payload object
    function onReceiveMessage(data: { text: string }) {
      console.log("Message received from server:", data)
      if (data && data.text) {
        setReceivedMessages((prev) => [...prev, data.text])
      }
    }

    socket.on("connect", onConnect)
    socket.on("disconnect", onDisconnect)
    socket.on("receive_message", onReceiveMessage) 

    return () => {
      socket.off("connect", onConnect)
      socket.off("disconnect", onDisconnect)
      socket.off("receive_message", onReceiveMessage)
    }
  }, [])

  const handlesubmit = () => {
    // Safety Check: Don't emit if there's no recipient or empty message
    if (!directUser?.id || !inputbox.trim()) {
      console.warn("Cannot send message: Missing recipient or empty text")
      return
    }

    console.log("Emitting message to:", directUser.id)
    socket.emit("send_message", {
      id: directUser.id,
      name: authstore?.username || "Anonymous",
      content: inputbox
    })
    setInputbox('')
  }

  return (
    <div className="p-6 flex flex-col justify-between text-zinc-100 font-sans">
       <div className="w-full h-8 bg-purple-600 ">
           <h1>{directUser ? directUser.username : 'No conversation selected'}</h1>
       </div>

       {/* Display Messages UI (Added so you can actually see them render) */}
       <div className="flex flex-col gap-2 my-4 max-h-[50vh] overflow-y-auto">
          {receivedMessages.map((msg, index) => (
            <div key={index} className="bg-zinc-800 p-2 rounded shadow">
              {`${msg}asf`}
            </div>
          ))}
       </div>

       <div className="absolute w-[75vw] bottom-3 h-29 flex flex-col gap-2 border-black border-2">
         <h1>Text editor</h1>
         <div className="flex">
           <input 
             value={inputbox} 
             onChange={(e) => setInputbox(e.target.value)} 
             className="p-2 border-none focus:outline-0 text-black" 
             type="text" 
             placeholder="Send Message"  
           />
           <button className="bg-blue-600 px-4 py-2" onClick={handlesubmit}>Send</button>
         </div>
       </div>
    </div>
  )
}

export default Dashboard