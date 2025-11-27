import { BadRequestException, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

export class UserAgent implements NestMiddleware{
    use(req: Request, res: Response, next: NextFunction) {
        if(req.headers["user-agent"]?.startsWith("Mozilla")) throw new BadRequestException("permission denide")
        if(req.headers["user-agent"]?.includes("chrome")) throw new BadRequestException("permission denide")
        next()
    }
}