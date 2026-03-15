import express from "express";
import { configDotenv } from "dotenv";
import colors from "colors";
import mongoose from "mongoose";
import  connectdb from "./Database/Db.mjs";
import router from "./Router/Goalrouter.mjs";
import errorhandle from "./Middlewares/Errormiddleware.mjs";
configDotenv();
const port = process.env.PORT || 5000;
const app = express();
app.use(express.json());
// app.use(errorhandle);
app.use("/user", router);
app.listen(port,()=>{
console.log(`server is listering ${port}`.cyan.underline);
connectdb()
});