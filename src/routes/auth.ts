import express, { Router } from "express";

import { LoginValidation, RegisterValidation } from "../schemas";
import { Type, validationMiddleware } from "../middlewares";
import { AuthController } from "../controllers/authController";
const authController = new AuthController();
const authRoute: Router = express.Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     description: Create a new user account
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - name
 *               -role
 *               -gender
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 6
 *                 example: password123
 *               name:
 *                 type: string
 *                 example: John Doe
 *               role:
 *                 type: string
 *                 enum: [user, admin]
 *                 default: user
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User registered successfully
 *                 data:
 *                   type: object
 *                 
 *       400:
 *         description: Bad request - validation error
 *         $ref: '#/components/responses/ValidationError'
 *       409:
 *         description: Conflict - user already exists
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "User with this email already exists"
 *               error: "Conflict"
 *               statusCode: 409
 */

authRoute.post(
  "/auth/login",
  validationMiddleware({
    schema: LoginValidation,
    type: Type["BODY"],
  }),
  /**
   * @openapi
   * /auth/login:
   *   post:
   *     tags:
   *       - Authentication
   *     summary: Login a user and return a JWT token
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Login'
   *     responses:
   *       '200':
   *         description: Login successful
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/SuccessResponse'
   *       '400':
   *         $ref: '#/components/responses/ValidationError'
   */
  authController.login
);
authRoute.post(
  "/auth/register",
    validationMiddleware({
    schema: RegisterValidation,
    type: Type["BODY"],
  }),
  // Add validation middleware for registration here when schema is defined
  authController.register
);

export { authRoute };
