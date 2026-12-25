import express from "express";
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";
const app = express();

// Middleware
app.use(express.json());

//routes declaration
app.use("/api/v1/users",userRouter)
app.use("/api/v1/users",postRouter)

//example rout: http://localhost:4000/api/v1/users/register

// Test route
app.get("/", (req, res) => {
    res.send("Welcome to my backend application!");
});

export default app;