import { UserInterface } from "../types";
import { UserModal } from "../models";
export class UserService {
  userExists = async (email: string): Promise<boolean> => {
    const userExist = await UserModal.exists({
      email: email,
    });
    return !!userExist;
  };

  createUser = async (user: UserInterface) => {
    const newUser = await UserModal.create({
      ...user,
    });
    await newUser.save();

    return {
      ...newUser,
      password: undefined,
    };
  };
  getAllUsers = async () => {
    const alluser = await UserModal.find().select("-password").exec();

    return alluser;
  };

  async getUser({ email }: { email: string }) {
    return await UserModal.findOne({
      email,
    });
  }
  async getUserById(id: string) {
    return await UserModal.findById(id);
  }
}
