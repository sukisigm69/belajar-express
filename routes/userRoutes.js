import express from 'express';
import { getUsers } from '../controllers/userController.js';

const userRouter = express.Router()

//get data users
userRouter.get('/', getUsers)

//crte data users
//update data users
//delete data users

export default userRouter