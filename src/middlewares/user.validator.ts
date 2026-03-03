import { body, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";

const userValidator = [
  body("first_name").isString().notEmpty().withMessage("First name is required"),
  body("last_name").isString(),
  body("email").isEmail().withMessage("Invalid email address"),
  body("dob").isDate().withMessage("Date of birth is required"),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if(!errors.isEmpty()) {
      return res.status(400).json({
        statusCode: 400,
        message: errors.array()
      });
    }
    next();
  }
];

export default userValidator;