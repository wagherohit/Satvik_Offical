import express from 'express'
import { loginUser,registerUser,adminLogin,verifyEmail } from '../controllers/userController.js'

const userRouter = express.Router();

userRouter.post('/register',registerUser)
userRouter.post("/verify-otp", verifyEmail);
userRouter.post('/login',loginUser)
userRouter.post('/admin',adminLogin)


export default userRouter