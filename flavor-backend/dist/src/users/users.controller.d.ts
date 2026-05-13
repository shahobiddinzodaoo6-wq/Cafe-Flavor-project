import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<{
        name: string;
        phone: string;
        address: string | null;
        id: number;
        role: import("@prisma/client").$Enums.UserRole;
    }[]>;
    findOne(id: number): Promise<{
        name: string;
        phone: string;
        address: string | null;
        id: number;
        role: import("@prisma/client").$Enums.UserRole;
    }>;
    create(dto: CreateUserDto): Promise<{
        name: string;
        phone: string;
        address: string | null;
        id: number;
        role: import("@prisma/client").$Enums.UserRole;
    }>;
    update(id: number, dto: UpdateUserDto): Promise<{
        name: string;
        phone: string;
        address: string | null;
        id: number;
        role: import("@prisma/client").$Enums.UserRole;
    }>;
    remove(id: number): Promise<{
        name: string;
        phone: string;
        password: string;
        address: string | null;
        id: number;
        role: import("@prisma/client").$Enums.UserRole;
    }>;
}
