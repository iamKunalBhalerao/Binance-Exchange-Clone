import express, { type Express } from "express";
import cors from "cors";
import authRouter from "./src/routes/auth.routes";
import cookieParser from "cookie-parser";
import { env } from "./src/lib/env";

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
  }),
);

app.get("/", (_req, res) => {
  res.send("Welcome to the Binance-Exchange-Clone API!");
});

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "OK" });
});

app.use("/api/v1/auth", authRouter);

export default app;
