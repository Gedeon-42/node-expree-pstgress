export interface LoginInterface {
  email: string;
  password: string;
}

export interface RegisterInterface {
  name: string;
  email: string;
  password: string;
  gender: "male" | "female" | "other";
  role?: string;
  isActive: boolean;
}

