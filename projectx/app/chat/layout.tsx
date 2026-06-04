'use client'
import Dashbaord from './page'
import { useEffect, useState } from 'react'
function DashboardLayout() {
  const [users, Getusers] = useState<any[]>([])
    const [choosen, setChoosen] = useState<any>()

  const [directUser, setDirectUser] = useState<object>()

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
  console.log("hello users:", { users })
  function handleUsername(user: any) {
    console.log(user)




  }
  return (
    <div>
      {/* search box  */}
      <div className='w-full h-18 top-0 flex justify-center items-center'>
        <input type="text" placeholder='Search' className='text-white w-2xl p-2 rounded-2xl' />

      </div>




      <div className='w-full h-screen flex'>

        <div className='w-18  h-full bg-red-500'>

        </div>

        <div>
          <div className='flex'>
            <div className='w-60 h-screen bg-green-500 p-2'>

              <div>


                <div>
                  <p>Direct Messages</p>
                  {users.map((user: any, index) => {
                    return <div key={index}>
                      <h1  onClick={() => setDirectUser(user)} className='text-black cursor-pointer'>{user?.username}</h1>
                    </div>
                  })}

                </div>

              </div>



            </div>

        

          </div>

        </div>

              <div className='w-screen h-screen bg-blue-500'>
              <Dashbaord users={users} setDirectUser={setDirectUser} directUser={directUser} />

              </div>
      </div>
    </div>
  )
}

export default DashboardLayout