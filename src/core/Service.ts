import { Request, Response } from "express";

abstract class Service {
  private _req: Request;
  private _res: Response;

  constructor(req: Request, res: Response) {
    this._req = req;
    this._res = res;
  }

  protected get req(): Request {
    return this._req;
  }

  protected get res(): Response {
    return this._res;
  }
}

export default Service;