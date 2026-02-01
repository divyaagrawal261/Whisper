import express from "express";
import dotenv from "dotenv";
import commentRoutes from "./routes/commentRoutes.js";
import dbConnect from "./config/dbConnect.js";
import cors from "cors";

dbConnect();

dotenv.config();

const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res)=>{
    console.log("Health check endpoint hit");
    res.status(200).json({status: "OK"});
})

app.use("/comments", commentRoutes);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})