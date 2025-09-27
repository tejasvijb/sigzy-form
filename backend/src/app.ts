import express, { Application, Request, Response } from "express";
import connectDB from "./config/db";
import bodyParser from "body-parser";
import * as dotenv from "dotenv";

const app: Application = express();
const port: number = 3000;

dotenv.config();

app.use(bodyParser.json());

app.get("/", (req: Request, res: Response) => {
    res.send("Hello World with TypeScript!");
});

app.post("/submit-form", (req: Request, res: Response) => {
    console.log("Received JSON data:", req.body);

    // get form data
    // validate data and save in monogo db

    const {
        fullname,
        mobile,
        email,
        pan,
        aadhar,
        creditType,
        employmentType,
        income,
    } = req.body;

    // validate data

    try {
    } catch {}

    res.json({ message: "JSON data received!", data: req.body });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    connectDB();
});
