export interface UserPayload {
  id: string;
}

declare global {
  namespace Express {
    export interface Request {
      userId?: string;
    }
  }
}
