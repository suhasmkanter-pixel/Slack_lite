'use client'
import { userAuthStore } from "@/utils/store";
import Link from "next/link";
import React, { useEffect, useState } from "react";
type workflows = { 
  id:string,
  workflow_name:string,
}

function WorkflowPage() {
   const user = userAuthStore(state=>state.user)
   
   const [ workflow,setWorkflow] = useState({value:false,workflowname:''})
   const [Error,setError] = useState<string|null>(null)
   const [workflows,setworkflows] = useState<workflows[]|[]>([])
   console.log(user,"User flow")
    function handleworkflow(){

        setWorkflow({
          ...workflow,
          value:!workflow.value
        })


    }

    async function CreateWorkflow(){
      if (workflow.workflowname == '' || !user?.id){
             
        return          
      }

        const payload = {
      userid: user.id, // Matches `const { userid: user_id, workflow_name } = req.body` on your backend
      workflow_name: workflow.workflowname,
    };

        
        try{
           console.log(workflow,"What I am sending")
           const res =await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/workspace/create`,{
            method:"POST",
            credentials:'include',
            headers:{
              'Content-Type':'application/json'
            },
            body:JSON.stringify(payload)
           })

           const data = await res.json(); 
           console.log(data,"Created Data Bro")
           setWorkflow({
            ...workflow,
            value:!workflow.value
           })
           
          
          }catch(err:any){

             setError(err.message||"Something unexpected as happened")
        }
      
        
    }



  useEffect(()=>{
   (async ()=>{
    if (user?.id){
    try { 
      console.log(user?.id,"hello")
     const data =  await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/workspace/fetch/${user?.id}`,{
      credentials:'include'
     })
     const res = await data.json(); 

     console.log(res,"Hello data")
     setworkflows(res?.data)
    }catch(err:any){

    }
  }
   })()  
  },[user])

  console.log(workflows)
  return (
    <div className="min-h-screen w-full bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header & Action Button */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Workflows
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Create and manage your automated workflows.
            </p>
          </div>
          <button
            onClick={handleworkflow}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99]"
          >
            <span className="text-base leading-none">
              {workflow.value ? "×" : "+"}
            </span>
            {workflow.value ? "Close" : "Add Workflow"}
          </button>
        </div>

        {/* Create Workflow Form */}
        {workflow.value && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Enter Workflow Name
                </label>
                <input
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setWorkflow({ ...workflow, workflowname: e.target.value })
                  }
                  value={workflow.workflowname}
                  type="text"
                  placeholder="e.g., Daily Slack Digest"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                />
              </div>
              <button
                onClick={CreateWorkflow}
                className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99]"
              >
                Create Workflow
              </button>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {Error && (
          <div
            role="alert"
            className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-red-500" />
            <span>{Error}</span>
          </div>
        )}

        {/* Workflows Grid / Empty State */}
        {workflows && workflows.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workflows.map((item) => (<Link
            key={item?.id} href={`/${item.id}`}>
              <div
                
                
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600">
                      #{item?.id?.slice(0, 8)}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-slate-900 group-hover:text-slate-700">
                    {item?.workflow_name}
                  </h3>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-400 truncate">
                  ID: {item?.id}
                </div>
              </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center">
            <p className="text-sm font-medium text-slate-700">
              No workflows yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Click &ldquo;Add Workflow&rdquo; above to create your first one.
            </p>
          </div>
        )}
      </div>
    </div>
  );

}

export default WorkflowPage;
