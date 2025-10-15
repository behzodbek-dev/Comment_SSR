import jwt from "jsonwebtoken";

export function CreateToken (data: object, secter_key: string): string{
    return jwt.sign(data, secter_key, {"expiresIn": "7d"});
};

export function VerifyToken (token:string, secret_key:string) {
    return jwt.verify(token, secret_key);
};
