import { AttendanceInterface } from "@/types/attendance.interface";
import { AttendanceModal } from "../models";
export class AttendanceService {
  attendanceExists = async (userId: string): Promise<boolean> => {
    const attendanceExist = await AttendanceModal.exists({
      userId: userId,
    });

    return !!attendanceExist;
  };

  createAttendance = async (attendance: AttendanceInterface) => {
    const newAttendance = await AttendanceModal.create({
      ...attendance,
    });
    await newAttendance.save();
    return {
      ...newAttendance,
      id: newAttendance._id,

    };
  };
  getAll = async () => {
    const allAttendance = await AttendanceModal.find().exec();

    return allAttendance;
  };

  async getUser({ email }: { email: string }) {
    return await AttendanceModal.findOne({
      email,
    });
  }
  async getUserById(id: string) {
    return await AttendanceModal.findById(id);
  }
}
