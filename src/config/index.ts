// src/config/index.ts
export interface ServerInterface {
  port: number;
  prefix: string;
  jwtSecret: string;
}

export const config: ServerInterface = {
  port: Number(process.env.PORT || 5500),
  prefix: String(process.env.PREFIX || "/api/v1"),
  jwtSecret: String(process.env.JWT_SECRET),
};

// Export database connection
export * from "./database";

// Export swagger setup
export * from "./swager";