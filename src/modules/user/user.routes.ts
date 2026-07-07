import express from 'express';
import { verifyJwt } from '../../middlewares/auth.middleware';
import validateRequest from '../../middlewares/validateRequest';
import { userController } from './user.controller';
import { UserRole } from '@prisma/client';
import { userValidation } from './user.validation';

const router = express.Router();

router.get(
    '/profile',
    verifyJwt(UserRole.USER, UserRole.ADMIN),
    userController.getUser,
);

router.post(
    '/update-profile',
    validateRequest(userValidation.userUpdateSchema),
    verifyJwt(UserRole.USER, UserRole.ADMIN),
    userController.updateUser,
);

router.get('/all-users', verifyJwt(UserRole.ADMIN), userController.getAllUsers);

export const userRoutes = router;
