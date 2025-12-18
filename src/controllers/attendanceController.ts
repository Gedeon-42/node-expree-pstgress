import { CreateAttendanceInterface } from "../types";
import { Request, Response } from "express";
import { ResponseService } from "../utils";
import { AttendanceService } from "../services";
import { AuthRequestInterface } from "../middlewares";
const responseService = new ResponseService();
const attendanceService = new AttendanceService();
export class AttendanceController {
  public async createAttendance(req: CreateAttendanceInterface, res: Response) {
    try {
      const { id, userId, status, date } = req.body;
      const attendanceExist = await attendanceService.attendanceExists(userId);
      if (attendanceExist) {
        return responseService.response({
          res,
          message: "Attendance Already Exists",
          statusCode: 400,
        });
      }
      const newUser = await attendanceService.createAttendance({
         id,
        userId,
        status,
        date,
       
      });

      return responseService.response({
        res,
        statusCode: 201,
        message: "User Created Successufly",
        success: true,
        data: newUser,
      });
    } catch (err) {
      const { message, stack } = err as Error;
      responseService.response({
        res,
        data: stack,
        message,
        statusCode: 500,
      });
    }
  }

  public async getAllUsers(req: Request, res: Response) {
    try {
      const users = await attendanceService.getAll();
      return responseService.response({
        res,
        message: "all Users",
        success: true,
        data: users,
      });
    } catch (error) {
      const { message, stack } = error as Error;
      return responseService.response({
        res,
        data: stack,
        message,
        statusCode: 500,
      });
    }
  }
  public async UserProfile(req: AuthRequestInterface, res: Response) {
    try {
      const user = req?.user;
      const userDetails = await attendanceService.getUserById(user?.sub as string);
      return responseService.response({
        res,
        data: userDetails,
        message: "UserFetched",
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
