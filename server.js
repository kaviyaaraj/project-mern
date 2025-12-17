const express = require("express");
const cors = require("cors");
const dotenv=require("dotenv");
const studentRoutes=require("./routes/studentRoutes");
const connectDB = require("./config/db");
const app = express();
dotenv.config();
connectDB();
app.use(cors());              
app.use(express.json());      

app.use("/api/students", studentRoutes);
 
app.listen(process.env.PORT || 5000, () =>
  console.log(`server running on port `)
);
 