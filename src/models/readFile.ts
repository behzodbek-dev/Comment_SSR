import fs from "fs/promises"
import path from "path"

export async function ReadFile(pathname:string, filename:string, file?:string){
    const fullPath = file ? path.join(process.cwd(), pathname, filename, file) : path.join(process.cwd(), pathname, filename);
    return await fs.readFile(fullPath, "utf-8");
};