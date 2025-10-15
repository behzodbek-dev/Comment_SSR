import { Stringify } from "../config";
import { HandleError, Response } from "./types";

export class ServerError extends Error {
    status: number;
    constructor(public message:string){
        super(message);
        this.status = 500;
    };
};

export class ClientError extends Error {
    constructor(public message:string, public status:number){
        super(message);
    };
};

export function GlobalError (error: HandleError, res:Response){
    const status: number = Number(error.status) || 500;
    res.writeHead(status, {"Content-type": "application/json"});
    return res.end(Stringify({status,  message: error.message}));
};