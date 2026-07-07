import ApiError from '../../utils/ApiError';
import httpstatus from 'http-status';
import { JwtPayload } from '../../types/jwt.types';
import prisma from '../../utils/prisma';
import { IUpdateUser } from './user.types';
import { UserRole } from '@prisma/client';

const getUser = async (user: JwtPayload) => {
    const result = await prisma.user.findUnique({
        where: {
            id: user.id,
        },
        select: {
            id: true,
            email: true,
            fullName: true,
            role: true,
            avatar: true,
            isVerified: true,
        },
    });
    return result;
};

const updateUser = async (user: JwtPayload, payload: IUpdateUser) => {
    const result = await prisma.user.update({
        where: {
            id: user.id,
        },
        data: payload,
    });
    return result;
};

const getAllUsers = async () => {
    const result = await prisma.user.findMany({
        where: {
            role: {
                not: UserRole.ADMIN,
            },
        },
        select: {
            id: true,
            avatar: true,
            email: true,
            fullName: true,
            role: true,
            isVerified: true,
            authProvider: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    return result;
};

export const userService = { getUser, updateUser, getAllUsers };
