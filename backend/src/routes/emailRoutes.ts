import { Router } from "express";
import { sendInvite } from "../controllers/EmailController";


 const router = Router(); 
router.post('/invite',sendInvite)
// router.post('/verify')
export default router