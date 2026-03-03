import { Request, Response } from "express";

const responseMiddleware = (req: Request, res: Response) => {
  // console.log(req.app.locals.response);
  return res.status(Number(req.app.locals.response.statusCode)).json(req.app.locals.response);
};

export default responseMiddleware;