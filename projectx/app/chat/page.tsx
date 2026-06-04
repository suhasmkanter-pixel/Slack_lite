'use client'

import { useEffect, useState } from "react"
import { socket } from '@/clients/socket'
import { useAuthStore } from "@/store/authstore"

function Dashboard() {
  const [isConnected, setIsConnected] = useState<boolean>(false)
  const authstore = useAuthStore((state) => state.user)
  const [transport, setTransport] = useState<string>("N/A")
  const [message, setMessage] = useState<string>("") // Track input text
  const [receivedMessages, setReceivedMessages] = useState<string[]>([]) // Store incoming messages
  const [users, Getusers] = useState<any[]>([])
  const [viewbox, Setviewbox] = useState<boolean>(false)
  const [choosen, setChoosen] = useState<any>()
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

    // 1. Listen for responses from the server
    function onReceiveMessage(data: { text: string }) {
      setReceivedMessages((prev) => [...prev, data.text])
    }

    socket.on("connect", onConnect)
    socket.on("disconnect", onDisconnect)
    socket.on("receive_message", onReceiveMessage) // 👈 Handle server messages

    return () => {
      socket.off("connect", onConnect)
      socket.off("disconnect", onDisconnect)
      socket.off("receive_message", onReceiveMessage)
    }
  }, [])


  const getAllUsers = async () => {

    try {
      let response = await fetch("http://localhost:8001/users")
      let data = await response.json()
      if (data) { Getusers(data.data) }
    } catch (err) { }
  }


  useEffect(() => {
    getAllUsers()
  }, [])

  const handlesubmit = () => {

    socket.emit("send_message", {
      id: choosen.id,
      name: authstore.username,
      content: inputbox
    })
    setInputbox('')
  }

  return (
    <div className="p-6 bg-zinc-950 min-h-screen text-zinc-100 font-sans">



      {
        users.map((user, key): any => {

          return <div key={key}>
            <button onClick={() => {
              Setviewbox(!viewbox)
              setChoosen(user)
            }}>{user.username}</button>
          </div>
        })
      }
      {
        viewbox && <div>
          <div>
            <h1>{choosen?.username}</h1>
            <div>
              <div className="overflow-auto w-50 h-56 bg-black text-white">
                {receivedMessages.map((message, key) => {

                  return <div key={key}>
                    <h1>{message.split(':')[1]}</h1>
                  </div>
                })}

              </div>



              <label htmlFor="">
                <input value={inputbox} onChange={(e) => setInputbox(e.target.value)} type="text" />
                <button onClick={() => handlesubmit()}>Send</button>
              </label>
            </div>
          </div>
        </div>
      }


    </div>
  )
}

export default Dashboard
 