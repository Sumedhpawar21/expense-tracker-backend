import asyncHandler from "../libs/async-handler";
import { ApiResponse } from "../libs/success-class-response";
import { AuthService } from "../services/auth-service";
import { loginSchema, registerSchema } from "../validations/auth-validation";
import bcrypt from "bcryptjs";

export class AuthController {
  authService: AuthService;
  constructor() {
    this.authService = new AuthService();
  }
  register = asyncHandler(async (req, res, next) => {
    const { full_name, email_id, password } = registerSchema.parse(req.body);
    const payload = {
      fullName: full_name,
      emailId: email_id,
      password: await bcrypt.hash(password, 10),
    };
    const response = await this.authService.add(payload);
    return res
      .status(201)
      .json(new ApiResponse("User registered successfully", response));
  });
  login = asyncHandler(async (req, res, next) => {
    const { email_id, password } = loginSchema.parse(req.body);
    const payload = {
      emailId: email_id,
      password,
    };
    const response = await this.authService.login(payload);
    return res.status(200).json(new ApiResponse("Login successful", response));
  });
}
