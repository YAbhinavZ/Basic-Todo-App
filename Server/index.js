
import dotenv from "dotenv";
dotenv.config({ path: '../.env' });
import connectDb from "./db/db.js";
import express from "express";
import cors from "cors"
//import routes 
import TodoRoutes from "./routes/TodoRoute.js"
const app = express();

connectDb();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use("/api",TodoRoutes);
const port = process.env.PORT || 8000;

app.listen(port, () => {
  console.log("Server is running");
});
