import express from "express";
import {
  signup,
  login,
  logout,
  updateProfile,
  checkAuth
} from "../controllers/auth.conrollers.js";
import isAuth from "../middlewares/isAuth.js";
const router = express.Router();

router.route("/signup").post(signup);
router.route("/login").post(login);
router.route("/logout").post(logout);
router.route("/updateProfile").post(isAuth, updateProfile);

router.get("/check", isAuth, checkAuth);

export default router;
