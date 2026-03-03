import UserController from "../controllers/UserController";
import Router from "../core/Router";
import responseMiddleware from "../middlewares/response";
import userValidator from "../middlewares/user.validator";

class UserRouter extends Router {
  constructor() {
    super();
    this.routesSetup();
  }

  public routesSetup(): void {
    this.router.get("/", UserController.getAllUsers, responseMiddleware);
    this.router.post("/", userValidator, UserController.createUser, responseMiddleware);
  }
};

export default new UserRouter();