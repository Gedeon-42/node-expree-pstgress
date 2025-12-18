import { Request, Response } from "express";
import { LoginInterface, RegisterInterface } from "../types";
import { comparePassword, ResponseService, hashPassword } from "../utils";
import { AuthService, UserService } from "../services";
const responseService = new ResponseService();
const userService = new UserService();
const authService = new AuthService();
export class AuthController {
  async login(req: Request, res: Response) {
    try {
      const body = req.body as LoginInterface;
      if (!body || !body.email || !body.password) {
        return responseService.response({
          res,
          message: "Invalid request body",
          statusCode: 400,
          success: false,
        });
      }
      const userExists = await userService.userExists(body.email);
      if (!userExists) {
        return responseService.response({
          res,
          message: "User does't exists",
          statusCode: 404,
        });
      }
      const user = await userService.getUser(req.body);
      const passwordMatch = await comparePassword(
        user?.password as string,
        body.password
      );
      if (!passwordMatch) {
        return responseService.response({
          res,
          message: "Invalid email or password",
          statusCode: 400,
        });
      }

      const token = await authService.loginService({
        _id: user?._id.toString() as string,
        role: user?.role ?? ("user" as string),
      });
      return responseService.response({
        res,
        message: "Login Successfuly",
        statusCode: 200,
        data: token,
      });
    } catch (error) {
      const { message, stack } = error as Error;
      responseService.response({
        res,
        data: stack,
        message,
        statusCode: 500,
      });
    }
  }
   async register(req: Request, res: Response) {
    try {
      const body = req.body as RegisterInterface;
      if (!body || typeof body !== "object" || !body.email || !body.password || !body.name) {
        return responseService.response({
          res,
          message:
            "Invalid request body. Ensure you send a JSON body with 'name', 'email' and 'password' and the header 'Content-Type: application/json'.",
          statusCode: 400,
          success: false,
        });
      }
      // Check if user already exists
      const userExists = await userService.userExists(body.email);
      if (userExists) {
        return responseService.response({
          res,
          message: "User already exists",
          statusCode: 400,
        });
      }

      // Create the new user (hash password before saving)
      const newUser = await userService.createUser({
        name: body.name,
        email: body.email,
        gender: body.gender,
        isActive: body.isActive,
        password: hashPassword(body.password),
        role: body.role ?? "user",
      });

      // Optionally generate a token for the newly registered user
      const token = await authService.registerService({
        _id: newUser?._id.toString() as string,
        role: newUser?.role ?? ("user" as string),
      });

      return responseService.response({
        res,
        statusCode: 201,
        message: "User registered successfully",
        success: true,
        data: { user: newUser, token },
      });
    } catch (error) {
      const { message, stack } = error as Error;
      responseService.response({
        res,
        data: stack,
        message,
        statusCode: 500,
      });
    }
  }
}
