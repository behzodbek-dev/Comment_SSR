import { Request, Response } from "../../utils/types";

export abstract class AuthController {
    abstract CREATE_USER: (req: Request, res: Response) => Promise<void>;
    abstract LOGIN_USER: (req: Request, res: Response) => Promise<void>;
};