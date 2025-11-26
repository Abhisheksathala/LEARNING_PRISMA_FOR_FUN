import express from "express";
import dotenv from "dotenv";
import authorRoute from "./src/routes/authorRoutes.js";
import BookRoute from "./src/routes/bookRoute.js";

dotenv.config();

const app = express();


app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Node.js + Prisma server is running 🚀");
});
// listening port
app.listen(process.env.PORT, () => {
  console.log("Server running on http://localhost:",process.env.PORT);
});


app.use("/api",authorRoute)
app.use("/api",BookRoute)
