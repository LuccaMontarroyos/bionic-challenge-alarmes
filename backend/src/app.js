import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import routes from "./routes/alarmRoutes.js";

dotenv.config();

class App {
  constructor() {
    this.server = express();
    mongoose.connect(process.env.MONGO_URI);
    this.middlewares();
    this.routes();
  }

  middlewares() {
    this.server.use(cors());
    this.server.use(express.json());
  }

  routes() {
    this.server.use("/alarm", routes);
  }
}

export default new App().server;
