import jwt from "jsonwebtoken";
import User from "../models/user.model";

export const generateToken = (userId: string): string => {
  return jwt.sign({ userId }, process.env.JWT_SECRET as string, {
    expiresIn: "1h",
  });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, process.env.JWT_SECRET as string);
};

export const generateTokenAndSaveInDB = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  const accessToken = jwt.sign({ userId }, process.env.JWT_SECRET as string, {
    expiresIn: "2h",
  });

  const refreshToken = jwt.sign(
    { userId },
    process.env.JWT_REFRESH_SECRET as string,
    {
      expiresIn: "7d",
    },
  );

  user.refreshToken = refreshToken;
  await user.save();

  return { accessToken, refreshToken };
};
