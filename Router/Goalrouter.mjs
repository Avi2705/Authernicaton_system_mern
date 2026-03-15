import express from "express"
const router = express.Router();
import  {getgoals ,createuser,getUser}  from "../controller/Goalscontroller.mjs";
import protect from "../Middlewares/authmiddleware.mjs";
router.get("/", getgoals);
router.post("/register",createuser);
router.get("/me" ,protect, getUser);

export default router;
