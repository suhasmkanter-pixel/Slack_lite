import { supabase } from "../utils/supabase";
import type {Request,Response} from 'express';

export async function createWorkflow(req:Request,res:Response):Promise<void>{
    
    console.log(req.body,"Hello One");
    const {userid,workflow_name} = req.body
    
     
    try{

        const {data,error} = await supabase.from('workspaces').insert({
            user_id:userid,
            workflow_name
        }).select("*").limit(1)

        console.log("It is Created:",data)
        
        res.status(202).json({
            success:true,
            message:"The workflow is successfully Created",
            data
        })
        return 
        
    }catch(err:any){

    }
 

}

export async function getWorkflow(req:Request,res:Response):Promise<void>{

    
    const {userid} = req.params
    console.log(userid,"userid")
    try { 

       const {data,error} =  await supabase.from('workspaces').select("*").eq('user_id',userid)
     console.log(data,error);

     res.json({
        data
     })
     return 
     
    }catch(err:any){

    }

}