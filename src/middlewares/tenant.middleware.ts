import ApiError from '../utils/ApiError';
import httpstatus from 'http-status';
import { NextFunction, Response } from 'express';
import prisma from '../utils/prisma';
import { JwtPayload } from '../types/jwt.types';
import { UserRole } from '@prisma/client';

async function verifyTenantAccess(req: any, res: Response, next: NextFunction) {
    try {
        const tenantId = req.headers['x-tenant-id'] as string;
        if (!tenantId) {
            throw new ApiError(
                httpstatus.BAD_REQUEST,
                'Tenant ID is required in x-tenant-id header',
            );
        }
        const user = req.user as JwtPayload;
        const accessVerified = await verifyAccess(user, tenantId);
        if (!accessVerified) {
            throw new ApiError(
                httpstatus.FORBIDDEN,
                'You do not have access to this tenant',
            );
        }
        req.tenantId = tenantId; // Attach tenantId to the request object for downstream use

        next();
    } catch (err) {
        next(err);
    }
}

async function verifyAccess(user: JwtPayload, tenantId: string) {
    let accessVerified = true;
    return accessVerified;
}

export { verifyTenantAccess };
