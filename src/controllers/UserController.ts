import { NextFunction, Request, Response } from "express";
import UserService from "../services/UserService";

class UserController {
  public static async getAllUsers(req: Request, res: Response, next: NextFunction) {
    const userService = new UserService(req, res);
    req.app.locals.response = await userService.getAllUsers();
    next();
  }

  public static async createUser(req: Request, res: Response, next: NextFunction) {
    const userService = new UserService(req, res);
    req.app.locals.response = await userService.createUser(req.body);
    next();
  }
}

export default UserController;