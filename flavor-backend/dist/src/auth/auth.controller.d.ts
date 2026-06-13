import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        user: {
            name: string;
            phone: string;
            address: string | null;
            role: import("@prisma/client").$Enums.UserRole;
            id: number;
        };
        access_token: string;
    }>;
    login(dto: LoginDto): Promise<{
        user: {
            name: string;
            phone: string;
            address: string | null;
            role: import("@prisma/client").$Enums.UserRole;
            id: number;
        };
        access_token: string;
    }>;
}
