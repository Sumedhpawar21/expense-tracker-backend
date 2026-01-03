import { prisma } from "../libs/prisma";
import bcrypt from "bcryptjs";
import { NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ErrorHandler } from "../libs/error-class";

export class AuthService {
  add = async (payload: {
    fullName: string;
    emailId: string;
    password: string;
  }) => {
    const existingUser = await prisma.user.findFirst({
      where: {
        emailId: payload.emailId,
      },
    });
    if (existingUser) {
      throw new ErrorHandler("User already exists with this email", 400);
    }

    const user = await prisma.user.create({
      data: payload,
    });
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!);

    return { token, user };
  };
  login = async (payload: { emailId: string; password: string }) => {
    const user = await prisma.user.findFirst({
      where: {
        emailId: payload.emailId,
      },
    });
    if (!user) {
      throw new ErrorHandler("User does not exist with this email", 400);
    }
    const isPasswordValid = await bcrypt.compare(
      payload.password,
      user.password
    );
    if (!isPasswordValid) {
      throw new ErrorHandler("Invalid credentials", 400);
    }
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!);
    return { token, user };
  };
}
