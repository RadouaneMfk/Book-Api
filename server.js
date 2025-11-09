import express from "express";
import BookRouter from "./routes/bookRouter.js"
import dbConnect from "./config/dbConnect.js"

const app = express();
const PORT = 3000;

dbConnect();

app.use(express.json());

app.use("/", BookRouter);

app.listen(PORT, console.log(`Server is running at http://localhost:${PORT}`));
