import express, { Application } from "express";
import UserRouter from "../routers/UserRouter";
import morgan from "morgan";
import { Request, Response, NextFunction } from "express";

class App {
  private express: Application;

  constructor() {
    this.express = express();

    this.initializeMiddlewares();
    this.initializeRoutes();
  }

  public get app(): Application {
    return this.express;
  }

  private initializeMiddlewares(): void {
    this.express.use(express.json());
    this.express.use(express.urlencoded({extended: false}));

    this.express.use(morgan("dev"));
  }

  private initializeRoutes(): void {
    this.express.use("/api/user", UserRouter.router);

    this.express.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      return res.status(500).json({
        statusCode: 500,
        message: err.message,
      });
    });
  }
}

export default App;