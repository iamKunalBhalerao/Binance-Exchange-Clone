import { Schema, model, type Model } from "mongoose";
import bcrypt from "bcrypt";

interface User {
  username: string;
  email: string;
  password: string;
  refreshToken?: string | null;
}

interface UserMethods {
  comparePassword(password: string): Promise<boolean>;
  compareRefreshToken(refreshToken: string): Promise<boolean>;
}

type UserModel = Model<User, {}, UserMethods>;

const userSchema = new Schema<User, UserModel, UserMethods>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    password: {
      type: String,
      required: true,
    },
    refreshToken: {
      type: String,
      default: null,
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (password: string) {
  return bcrypt.compare(password, this.password);
};

userSchema.methods.compareRefreshToken = async function (refreshToken: string) {
  return refreshToken === this.refreshToken;
};

const User = model("User", userSchema);
export default User;
