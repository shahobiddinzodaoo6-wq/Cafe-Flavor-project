"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var PrismaExceptionFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
let PrismaExceptionFilter = PrismaExceptionFilter_1 = class PrismaExceptionFilter {
    logger = new common_1.Logger(PrismaExceptionFilter_1.name);
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        if (exception instanceof client_1.Prisma.PrismaClientInitializationError) {
            this.logger.error(`Prisma init error [${exception.errorCode}]: ${exception.message}`);
            return response.status(common_1.HttpStatus.SERVICE_UNAVAILABLE).json({
                statusCode: common_1.HttpStatus.SERVICE_UNAVAILABLE,
                error: 'Service Unavailable',
                message: 'Database is not available. Please try again later.',
            });
        }
        if (exception instanceof client_1.Prisma.PrismaClientValidationError) {
            this.logger.error(`Prisma validation error: ${exception.message}`);
            return response.status(common_1.HttpStatus.BAD_REQUEST).json({
                statusCode: common_1.HttpStatus.BAD_REQUEST,
                error: 'Bad Request',
                message: 'Invalid data provided.',
            });
        }
        const err = exception;
        this.logger.error(`Prisma [${err.code}]: ${err.message}`);
        switch (err.code) {
            case 'P2002': {
                const fields = err.meta?.target?.join(', ') ?? 'field';
                return response.status(common_1.HttpStatus.CONFLICT).json({
                    statusCode: common_1.HttpStatus.CONFLICT,
                    error: 'Conflict',
                    message: `A record with this ${fields} already exists.`,
                });
            }
            case 'P2025':
                return response.status(common_1.HttpStatus.NOT_FOUND).json({
                    statusCode: common_1.HttpStatus.NOT_FOUND,
                    error: 'Not Found',
                    message: err.meta?.cause ?? 'Record not found.',
                });
            case 'P2003':
                return response.status(common_1.HttpStatus.BAD_REQUEST).json({
                    statusCode: common_1.HttpStatus.BAD_REQUEST,
                    error: 'Bad Request',
                    message: `Related record not found (foreign key: ${err.meta?.field_name}).`,
                });
            case 'P2014':
                return response.status(common_1.HttpStatus.BAD_REQUEST).json({
                    statusCode: common_1.HttpStatus.BAD_REQUEST,
                    error: 'Bad Request',
                    message: 'The operation violates a required relation.',
                });
            case 'ECONNREFUSED':
            case 'ENOTFOUND':
            case 'ETIMEDOUT':
                return response.status(common_1.HttpStatus.SERVICE_UNAVAILABLE).json({
                    statusCode: common_1.HttpStatus.SERVICE_UNAVAILABLE,
                    error: 'Service Unavailable',
                    message: 'Database is not available. Please try again later.',
                });
            default:
                return response.status(common_1.HttpStatus.INTERNAL_SERVER_ERROR).json({
                    statusCode: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
                    error: 'Internal Server Error',
                    message: 'An unexpected database error occurred.',
                });
        }
    }
};
exports.PrismaExceptionFilter = PrismaExceptionFilter;
exports.PrismaExceptionFilter = PrismaExceptionFilter = PrismaExceptionFilter_1 = __decorate([
    (0, common_1.Catch)(client_1.Prisma.PrismaClientKnownRequestError, client_1.Prisma.PrismaClientInitializationError, client_1.Prisma.PrismaClientValidationError)
], PrismaExceptionFilter);
//# sourceMappingURL=prisma-exception.filter.js.map