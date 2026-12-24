// routes/workflowRoutes.ts
import { Router } from "express";
import { createWorkflow, getWorkflow } from "../controllers/workflowController";

const router = Router();

router.post("/create", createWorkflow);
router.get(`/fetch/:userid`,getWorkflow)
export default router;