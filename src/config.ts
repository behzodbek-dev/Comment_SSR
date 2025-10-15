import { HandleError } from "./utils/types";
import dotenv from "dotenv";
dotenv.config();

export enum Methods {
    CREATE = "POST",
    READ = "GET",
    UPDATE = "PUT",
    DELETE = "DELETE"
};

export function Stringify(data: object){
    return JSON.stringify(data);
};

export const Configurs = {
    PORT: process.env?.PORT,
    token_key: process.env?.SECRET_KEY
};