import { Router } from "express"
import { loginUser, logoutuser, registerUser } from "../controllers/user.controllers.js";
const userRouter=Router();

userRouter.route('/register').post(registerUser);
userRouter.route('/login').post(loginUser);
userRouter.route('/logout').post(logoutuser);
export default userRouter;