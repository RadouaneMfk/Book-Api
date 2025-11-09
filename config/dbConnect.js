import express from "express";
import mongoose from "mongoose";
import {configDotenv} from "dotenv";

configDotenv();

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("db connect seccussfully");
    } catch (error) {
        console.log(error);
    }
}

export default dbConnect;