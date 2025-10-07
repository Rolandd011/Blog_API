import express from "express";
import postRoutes from "./routes/postRoutes.js"
import usersRoutes from "./routes/usersRoutes.js"

const PORT = 3000;

const app = express();
app.use(express.json())

app.use("/posts", postRoutes)
app.use("/users", usersRoutes)

app.listen(PORT, () =>{
    console.log(`Server runs on ${PORT}`)
})