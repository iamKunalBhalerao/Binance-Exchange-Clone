import type { CookieOptions, Request, Response } from "express";
import { signInSchema, signUpSchema } from "../types/auth.types";
import User from "../models/user.model";
import { generateTokenAndSaveInDB } from "../helpers/auth.helper";
import { httpOptions } from "../config/http.config";
import { sendWelcomeEmail } from "../lib/email";

/**
 * Sign Up Controller
 * @param req: Request => username, email, password
 * @param res: Response => user, accessToken, refreshToken
 * @returns => message, user, accessToken, refreshToken
 */
export const signUpController = async (req: Request, res: Response) => {
  try {
    const { data, success } = signUpSchema.safeParse(req.body);
    if (!success)
      return res.status(400).json({ message: "Invalid Email or Password!" });

    const { username, email, password } = data;

    const isUserExists = await User.findOne({ $or: [{ username }, { email }] });
    if (isUserExists)
      return res.status(409).json({ message: "User already exists" });

    const newUser = new User({ username, email, password });
    await newUser.save();

    // const welcomeEmail = await sendWelcomeEmail(
    //   newUser.email,
    //   newUser.username,
    // );

    const { accessToken, refreshToken } = await generateTokenAndSaveInDB(
      newUser._id.toString(),
    );

    res
      .cookie("accessToken", accessToken, httpOptions as CookieOptions)
      .cookie("refreshToken", refreshToken, httpOptions as CookieOptions)
      .status(201)
      .json({
        message: "User signed up successfully",
        user: {
          id: newUser._id,
          username: newUser.username,
          email: newUser.email,
        },
        accessToken,
        refreshToken,
      });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

/**
 * Sign In Controller
 * @param req: Request => email, password
 * @param res: Response => user, accessToken, refreshToken
 * @returns => message, user, accessToken, refreshToken
 */
export const signInController = async (req: Request, res: Response) => {
  try {
    const { data, success } = signInSchema.safeParse(req.body);
    if (!success)
      return res.status(400).json({ message: "Invalid Email or Password!" });

    const { email, password } = data;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: "Invalid Email or Password!" });

    const { accessToken, refreshToken } = await generateTokenAndSaveInDB(
      user._id.toString(),
    );

    res
      .cookie("accessToken", accessToken, httpOptions as CookieOptions)
      .cookie("refreshToken", refreshToken, httpOptions as CookieOptions)
      .status(200)
      .json({
        message: "User signed in successfully",
        user: { id: user._id, username: user.username, email: user.email },
        accessToken,
        refreshToken,
      });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * Sign Out Controller
 * @param req: Request
 * @param res: Response
 * @returns => message
 */
export const signOutController = async (req: Request, res: Response) => {
  try {
    res
      .clearCookie("accessToken", httpOptions as CookieOptions)
      .clearCookie("refreshToken", httpOptions as CookieOptions)
      .status(200)
      .json({ message: "User signed out successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * Refresh Token Controller
 * @param req: Request
 * @param res: Response
 * @returns => message, accessToken, refreshToken
 */
export const refreshTokenController = async (req: Request, res: Response) => {
  try {
    const userId = req.userId!;

    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken)
      return res.status(401).json({ message: "Refresh token not found" });

    const user = await User.findById(userId);
    if (!user) return res.status(401).json({ message: "User not found" });

    const compareRefreshToken = await user.compareRefreshToken(refreshToken);
    if (!compareRefreshToken)
      return res.status(401).json({ message: "Invalid refresh token" });

    const { accessToken, refreshToken: newRefreshToken } =
      await generateTokenAndSaveInDB(userId); // Replace with actual user ID
    res
      .cookie("accessToken", accessToken, httpOptions as CookieOptions)
      .cookie("refreshToken", newRefreshToken, httpOptions as CookieOptions)
      .status(200)
      .json({ message: "Token refreshed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * Get Me Controller
 * @param req: Request
 * @param res: Response
 * @returns => message, user
 */
export const getMeController = async (req: Request, res: Response) => {
  try {
    const userId = req.userId!;

    const user = await User.findById(userId).select("-password -refreshToken");
    if (!user)
      return res
        .clearCookie("accessToken", httpOptions as CookieOptions)
        .clearCookie("refreshToken", httpOptions as CookieOptions)
        .status(404)
        .json({ message: "User not found" });
    res
      .status(200)
      .json({ message: "User profile retrieved successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
