import { Router } from "express";
import {
  getMeController,
  refreshTokenController,
  signInController,
  signOutController,
  signUpController,
} from "../controllers/auth.controller";

const authRouter: Router = Router();

authRouter.route("/signup").post(signUpController);
authRouter.route("/signin").post(signInController);
authRouter.route("/signout").post(signOutController);
authRouter.route("/refresh-token").post(refreshTokenController);
authRouter.route("/me").get(getMeController);

export default authRouter;
