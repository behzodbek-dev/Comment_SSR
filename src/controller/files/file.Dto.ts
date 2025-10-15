import { Request, Response } from "../../utils/types";

export abstract class FileDto {
    abstract GET_REGISTER: (req: Request, res: Response) => Promise<void>;
    abstract GET_FILES: (res: Response, reqUrl: string) => Promise<void>;
};