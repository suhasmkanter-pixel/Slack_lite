import {create}  from 'zustand'
import { persist } from 'zustand/middleware'

type UserData = { 
    id:string,
    email:string,
    username:string,
    created_at:string
}
interface userAuth { 
    isloading:boolean,
    error:string|null
    login:(formData:{email:string,password:string})=>Promise<void>,
    success:boolean,
    register:(formData:{username:string,email:string,password:string})=>Promise<void>,
    user: UserData|null
        
}

export const userAuthStore = create<userAuth>()(
  
  persist(
    
    (set)=>({
    
    isloading:false,
    error:null,
    user:null,
    success:false,
    login: async (formData)=>{
    
        try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log(data,"Hello world bro")
      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password");
      }

      if (data.token) {
          set({user:data?.user})
      }

   
    } catch (err) {
     set(
        {
        error:err instanceof Error ? err.message : "An unexpected error occurred"
        }
     )
    } finally {
      set({isloading:false});
    }
    },
    register:async (formData)=>{

         try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      set({success:true});


    } catch (err) {
      set({error:
        err instanceof Error ? err.message : "An unexpected error occurred"
    });
    } finally {
         set({isloading:false})
    }
    },
})
  ,{
 name: "slacker-auth-storage",
      // Only persist user; keep loading/error/success ephemeral
      partialize: (state) => ({ user: state.user }),
  }))