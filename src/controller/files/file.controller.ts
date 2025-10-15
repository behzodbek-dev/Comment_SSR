import path from "path";
import { Stringify } from "../../config";
import { ReadFile } from "../../models/readFile";
import { GlobalError } from "../../utils/error";
import { HandleError, Request, Response } from "../../utils/types";
import { FileDto } from "./file.Dto";

class FileController extends FileDto {
    GET_REGISTER: (req: Request, res: Response) => Promise<void>;
    GET_FILES: (res: Response, reqUrl: string) => Promise<void>;
    constructor(){
        super();
        this.GET_REGISTER = async (req, res) => {
            try {
                const file:string = await ReadFile("public", "html", "index.html");
                res.writeHead(200, {"Content-type": "text/html"});
                res.end(file);
            } catch (error) {
                GlobalError(error as HandleError, res);  
            };
        };
        this.GET_FILES = async (res, reqUrl) => {
            try {
                const fileExt:string = path.extname(reqUrl).slice(1);
                const FileName:string = reqUrl.split("/").pop() as string;
                const file:string = await ReadFile("public", fileExt, FileName);
                res.writeHead(200, {"Content-type": `text/${fileExt}`});
                res.end(file);
            } catch (error) {
                GlobalError(error as HandleError, res);
            };
        };
    };
};


export default new FileController();