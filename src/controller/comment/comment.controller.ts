import { Configurs, Stringify } from "../../config";
import { validateComment } from "../../lib/joi/joi";
import { VerifyToken } from "../../lib/jwt/jwt";
import { ReadFile } from "../../models/readFile";
import { WriteFile } from "../../models/writeFile";
import { ClientError, GlobalError, ServerError } from "../../utils/error";
import { Comment, HandleError, Request, Response, User } from "../../utils/types";
import { CommentControl } from "./comment.Dto";

class CommentController extends CommentControl {
    CREATE_COMMENT: (req: Request, res: Response, token:string) => Promise<void>;
    GET_COMMENTS: (res: Response, token: string) => Promise<void>;
    constructor(){
        super();
        this.CREATE_COMMENT = async (req, res, token) => {
            try {
                let incoming: string | Comment | User = '';
                req.on("data", chunk => {
                    incoming += chunk;
                });
                req.on("end", async () => {
                    try {
                        if(token){
                            incoming = JSON.parse(incoming as string) as Comment;
                            const { error } = validateComment.validate(incoming);
                            if(error) throw new ClientError(error.message, 400);
                            else {
                                const checkToken = VerifyToken(token, Configurs.token_key as string);
                                if(!checkToken) throw new ClientError("Invalid or expired token", 401);
                                let users: User[] | string = await ReadFile("db", "users.json");
                                users = JSON.parse(users) as User[];
                                if(users){
                                    let comments:Comment[] | string =  await ReadFile("db", "comment.json");
                                    comments = JSON.parse(comments) as Comment[];
                                    if(!comments) throw new ServerError("ServerError. Please try again later.");
                                    const user:User = users.find((val) => val.email == (checkToken as User).email) as User;
                                    if(user){
                                        const comment: Comment = {
                                            ...incoming,
                                            id: comments.length ? comments.at(-1)?.id! + 1 : 1,
                                            user_id: user.id,
                                            date: Date.now()
                                        };
                                        comments.push(comment);
                                        await WriteFile(comments, "db", "comment.json");
                                        res.writeHead(201, {"Content-type": "application/json"});
                                        res.end(Stringify({status: 201, message: "Comment successfully created."}));
                                    } else throw new ClientError("User not found.", 404);
                                } else throw new ServerError("ServerError. Please try again later.");
                            };
                        } else throw new ClientError("Unauthorized. Token is required.", 401);
                    } catch (error) {
                        GlobalError(error as HandleError, res);  
                    };
                });
            } catch (error) {
                GlobalError(error as HandleError, res);  
            };
        }; 
        this.GET_COMMENTS = async (res, token) => {
            try {
                const checkToken = VerifyToken(token, Configurs.token_key as string);
                if(checkToken){
                    let comments:Comment[] | string = await ReadFile("db", "comment.json");
                    comments = JSON.parse(comments) as Comment[];
                    const userComments:Comment[] = comments.filter((val) => val.user_id == (checkToken as User).id);
                    res.writeHead(200, {"Content-type": "application/json"});
                    res.end(Stringify({data: comments, user_comments: userComments}));
                } else throw new ClientError("Token expired or invalid.", 400);
            } catch (error) {
                GlobalError(error as HandleError, res);
            };  
        };
    };
};

export default new CommentController();