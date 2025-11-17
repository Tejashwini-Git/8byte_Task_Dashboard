/**
 * Error handling middleware
 */
import { Request, Response } from 'express';
export declare class ApiError extends Error {
    statusCode: number;
    details?: any | undefined;
    constructor(statusCode: number, message: string, details?: any | undefined);
}
export declare const errorHandler: (err: Error | ApiError, _req: Request, res: Response, _next: any) => Response<any, Record<string, any>>;
//# sourceMappingURL=errorHandler.d.ts.map