import express from "express"
import dotenv from "dotenv"
dotenv.config()
import connectDb from "./config/db.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.route.js";
const app=express()
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",authRouter)


const port=process.env.PORT || 5000;



app.listen(port,()=>{
    connectDb();
    console.log(`server started: ${port}`);
})


