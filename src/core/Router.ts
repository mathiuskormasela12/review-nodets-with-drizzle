import { Router as ExpressRouter } from "express";

abstract class Router {
  private expressRouter: ExpressRouter;

  constructor() {
    this.expressRouter = ExpressRouter();
  }

  public get router(): ExpressRouter {
    return this.expressRouter;
  }
};

export default Router;