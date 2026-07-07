import ApiError from '../../utils/ApiError';
import sendResponse from '../../utils/ApiResponse';
import catchAsync from '../../utils/catchAsync';
import httpstatus from 'http-status';
import { JwtPayload } from '../../types/jwt.types';
import { userService } from './user.service';

const getUser = catchAsync(async (req: any, res) => {
    const result = await userService.getUser(req.user as JwtPayload);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: 'User Retrieved Successfylly',
        data: result,
    });
});

const updateUser = catchAsync(async (req: any, res) => {
    const result = await userService.updateUser(
        req.user as JwtPayload,
        req.body,
    );
    sendResponse(res, {
        statusCode: httpstatus.OK,
        success: true,
        message: 'User Profile Updated Successfylly',
        data: result,
    });
});

const getAllUsers = catchAsync(async (req: any, res) => {
    const result = await userService.getAllUsers();
    sendResponse(res, {
        statusCode: httpstatus.OK,
        success: true,
        message: 'All User Profile Fetched Successfylly',
        data: result,
    });
});

export const userController = { getUser, updateUser, getAllUsers };
