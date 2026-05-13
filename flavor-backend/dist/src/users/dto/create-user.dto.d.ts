import { UserRole } from '@prisma/client';
export declare class CreateUserDto {
    name: string;
    phone: string;
    password: string;
    address?: string;
    role?: UserRole;
}
