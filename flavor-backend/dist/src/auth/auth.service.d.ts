import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
        user: {
            name: string;
            phone: string;
            address: string | null;
            id: number;
            role: import("@prisma/client").$Enums.UserRole;
        };
        access_token: string;
    }>;
    login(dto: LoginDto): Promise<{
        user: {
            name: string;
            phone: string;
            address: string | null;
            id: number;
            role: import("@prisma/client").$Enums.UserRole;
        };
        access_token: string;
    }>;
    private sign;
}
