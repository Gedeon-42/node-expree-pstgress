import express, { Router } from "express";
import { AttendanceController } from "../controllers";

const attendanceRouter: Router = express.Router();
const attendanceController = new AttendanceController();

/**
 * @openapi
 * /attendance:
 *   post:
 *     tags:
 *       - Attendance
 *     summary: Create an attendance record
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               status:
 *                 type: string
 *                 enum: [present, absent, late, excused]
 *             required: [userId, status]
 *     responses:
 *       '201':
 *         description: Attendance created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 */
attendanceRouter.post("/attendance", attendanceController.createAttendance.bind(attendanceController));

/**
 * @openapi
 * /attendance:
 *   get:
 *     tags:
 *       - Attendance
 *     summary: Get all attendance records
 *     responses:
 *       '200':
 *         description: List of attendances
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 */
attendanceRouter.get("/attendance", attendanceController.getAllUsers.bind(attendanceController));

/**
 * @openapi
 * /attendance/{attendanceId}:
 *   get:
 *     tags:
 *       - Attendance
 *     summary: Get attendance by id
 *     parameters:
 *       - in: path
 *         name: attendanceId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Attendance record
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       '404':
 *         $ref: '#/components/responses/NotFoundError'
 */
attendanceRouter.get("/attendance/:attendanceId", (req, res) => {
	// Handler not implemented in controller; leave placeholder to avoid runtime errors
	res.status(501).json({ success: false, message: "Not implemented", statusCode: 501 });
});

export { attendanceRouter };