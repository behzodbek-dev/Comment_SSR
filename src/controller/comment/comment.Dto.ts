import { Request, Response } from "../../utils/types";

export abstract class CommentControl {
    abstract CREATE_COMMENT: (req:Request, res:Response, token:string) => Promise<void>;
    abstract GET_COMMENTS: (res:Response, token:string) => Promise<void>;
};