import express from "express"
import userRouter from "./routes/userRoutes.js"

const app = express()
const port = 3000

app.use("/api/users", userRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
