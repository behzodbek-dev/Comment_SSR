import http from "http";
import { Methods } from "./config";
import userController from "./controller/user/user.controller";
import commentController from "./controller/comment/comment.controller";
import { ReadFile } from "./models/readFile";
import fileController from "./controller/files/file.controller";

const PORT = process.env.PORT || 3000;
console.log(process.cwd());

const server = http.createServer(async (req, res) => {
    const reqUrl:string = (req.url as string).trim().toLowerCase();
    const reqMethod:string = (req.method as string).trim().toUpperCase();
    const token:string = req.headers["token"] as string;
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET, POST, OPTIONS, PUT, PATCH, DELETE"
    );
    res.setHeader(
      "Access-Control-Allow-Headers",
      "X-Requested-With,content-type"
    );
    res.setHeader("Access-Control-Allow-Credentials", "true");
    if(reqMethod == "OPTIONS") return res.end("");
    if(reqUrl.startsWith("/api/auth")){
      if(reqUrl.startsWith("/api/auth/register") && reqMethod == Methods.CREATE) return userController.CREATE_USER(req, res); 
      if(reqUrl.startsWith("/api/auth/login") && reqMethod == Methods.CREATE) return userController.LOGIN_USER(req, res);   
    };
    if(reqUrl.startsWith("/api/comments")){
      if(reqUrl.startsWith("/api/comments/create") && reqMethod == Methods.CREATE) return commentController.CREATE_COMMENT(req, res, token);
      if(reqUrl.startsWith("/api/comments/get") && reqMethod == Methods.READ) return commentController.GET_COMMENTS(res, token);
    };
    if(reqUrl.startsWith("/")){
      if(reqUrl.endsWith(".js") || reqUrl.endsWith(".html") && reqMethod == Methods.READ) return fileController.GET_FILES(res, reqUrl);
      if(reqUrl.startsWith("/") && reqMethod == Methods.READ) return fileController.GET_REGISTER(req, res);
    };
}).listen(PORT, () => console.log(`Server is working on port ${PORT}`));