import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import linksRoutes from "./routes/links.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/links", linksRoutes);

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI;
mongoose.connect(MONGO, { })
  .then(()=> {
    console.log("Mongo connected");
    app.listen(PORT, ()=> console.log("Server running on", PORT));
  })
  .catch(err => {
    console.error("Mongo connect error", err);
  });
