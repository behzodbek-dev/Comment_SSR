import { IncomingMessage, ServerResponse } from "http";

export interface Comment {
    id?: number;
    username?: string;
    message: string;
    user_id?: number | undefined;
    date?: number
};

export type Request = IncomingMessage;
export type Response = ServerResponse<IncomingMessage>;

export interface HandleError {
    status: number;
    message: string;
};

export interface User {
    username: string;
    email: string;
    password: string;
    id?: number;
};