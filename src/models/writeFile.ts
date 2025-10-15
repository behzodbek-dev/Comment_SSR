import fs from "fs/promises";
import path from "path";
import { Comment, User } from "../utils/types";

export async function WriteFile(data: User | Comment | User[] | Comment[], pathname:string, filename:string, file?:string){
    return await fs.writeFile(path.join(process.cwd(), pathname, (file ? filename && file : filename)), JSON.stringify(data, null, 4));
};