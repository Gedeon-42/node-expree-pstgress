import {
  Type,
  validationMiddleware,
  authMiddleware,
  roleMiddleware,
} from "../middlewares";
import { UserSchemaValidation } from "../schemas";
import express, { Router } from "express";
import { UserController } from "../controllers";

const userRoute: Router = express.Router();
const userController = new UserController();




userRoute.post(
  /**
   * @openapi
   * /users:
   *   post:
   *     tags:
   *       - Users
   *     summary: Create a new user
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Register'
   *     responses:
   *       '201':
   *         description: User created successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/SuccessResponse'
   *       '400':
   *         $ref: '#/components/responses/ValidationError'
   */
  "/users",
  validationMiddleware({
    schema: UserSchemaValidation,
    type: Type.BODY,
  }),
  userController.createUser
);
userRoute.get(
  /**
   * @openapi
   * /users:
   *   get:
   *     tags:
   *       - Users
   *     summary: Get all users (admin only)
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       '200':
   *         description: List of users
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/SuccessResponse'
   *       '401':
   *         $ref: '#/components/responses/UnauthorizedError'
   */
  "/users",
  authMiddleware,
  roleMiddleware("admin"),
  userController.getAllUsers
);
userRoute.get(
  /**
   * @openapi
   * /users/profile:
   *   get:
   *     tags:
   *       - Users
   *     summary: Get profile for the authenticated user
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       '200':
   *         description: User profile
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/SuccessResponse'
   *       '401':
   *         $ref: '#/components/responses/UnauthorizedError'
   */
  "/users/profile",
  authMiddleware,
  roleMiddleware("all"),
  userController.UserProfile
);

export { userRoute };
