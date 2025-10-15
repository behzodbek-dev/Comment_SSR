import { Configurs, Stringify } from "../../config";
import { validateUser } from "../../lib/joi/joi";
import { CreateToken } from "../../lib/jwt/jwt";
import { ReadFile } from "../../models/readFile";
import { WriteFile } from "../../models/writeFile";
import { ClientError, GlobalError, ServerError } from "../../utils/error";
import { HandleError, Request, Response, User } from "../../utils/types";
import { AuthController } from "./user.Dto";

class UserController extends AuthController {
    CREATE_USER: (req: Request, res: Response) => Promise<void>;
    LOGIN_USER: (req: Request, res: Response) => Promise<void>;
    constructor(){
        super();
        this.CREATE_USER = async (req, res) => {
            try {
                let incoming:User | string = '';
                req.on("data", chunk => {
                    incoming += chunk;
                });
                req.on("end", async () => {
                    try {
                        if(!incoming) throw new ClientError("User must be provided.", 400);
                        incoming = JSON.parse(incoming as string) as User;
                        const { error } = validateUser.validate(incoming);
                        if(!error){
                            let users:User[] | string = await ReadFile("db", "users.json");
                            users = JSON.parse(users) as User[];
                            if(!users) throw new ServerError("Can't read users.");
                            const user:User = users.find((val) => val.username == (incoming as User).username) as User;
                            if(user) throw new ClientError("User already exists.", 409);
                            incoming = {
                                ...incoming,
                                id: users.length ? users.at(-1)?.id! + 1: 1
                            };
                            users.push(incoming);
                            WriteFile(users, "db", "users.json");
                            const token:string = CreateToken({email: incoming.email, id: incoming.id}, Configurs.token_key!);
                            res.writeHead(200, {"Content-type": "application/json"});
                            res.end(Stringify({status: 200, message: "User successfuly created.", token}));
                        } else throw new ClientError(error.message, 400);
                    } catch (error) {
                        GlobalError(error as HandleError, res);  
                    };
                });
            } catch (error) {
                GlobalError(error as HandleError, res);  
            };
        };
        this.LOGIN_USER = async (req, res) => {
            try {
                let incoming: string | User = '';
                req.on("data", chunk => {
                    incoming += chunk;
                });
                req.on("end", async () => {
                    try {
                        incoming = JSON.parse(incoming as string);
                        const { error } = validateUser.validate(incoming);
                        if(error) throw new ClientError(error.message, 400);
                        else {
                            let users: string | User[] = await ReadFile("db", "users.json");
                            users = JSON.parse(users) as User[];
                            if(users){
                                const user: User = users.find((val) => val.username == (incoming as User).username && val.email == (incoming as User).email && val.password == (incoming as User).password) as User;
                                if(!user) throw new ClientError("User not found.", 404);
                                const token: string = CreateToken({email: user.email, id: user.id}, Configurs.token_key as string);
                                res.writeHead(200, {"Content-type": "application/json"});
                                res.end(Stringify({status: 200, message: "User successfully logined.", token}));
                            } else throw new ServerError("ServerError: PLease try again later.");
                        };
                    } catch (error) {
                        GlobalError(error as HandleError, res);  
                    };
                });
            } catch (error) {
                GlobalError(error as HandleError, res);  
            };
        };
    };
};


export default new UserController();