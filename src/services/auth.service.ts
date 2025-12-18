import { generateToken } from "../utils";

export class AuthService {
  async loginService(user: { _id: string; role: string }): Promise<string> {
    return generateToken({ id: user._id, role: user.role });
  }

  async registerService(user: { _id: string; role: string }): Promise<void> {
    return ;
  }
}
