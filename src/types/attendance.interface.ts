import { Request } from "express";
export interface AttendanceInterface {
  id: string;
  userId: string;
  date: string;
  status: "present" | "absent" | "late" | "excused";
 
}
export interface CreateAttendanceInterface extends Request {
  // <Omit<AttendanceInterface, 'createAt'>>
  body: AttendanceInterface;
}
