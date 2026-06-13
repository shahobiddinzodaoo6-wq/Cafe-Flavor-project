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
        role: import("@prisma/client").$Enums.UserRole;
        id: number;
    }[]>;
    findOne(id: number): Promise<{
        name: string;
        phone: string;
        address: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        id: number;
    }>;
    create(dto: CreateUserDto): Promise<{
        name: string;
        phone: string;
        address: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        id: number;
    }>;
    update(id: number, dto: UpdateUserDto): Promise<{
        name: string;
        phone: string;
        address: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        id: number;
    }>;
    remove(id: number): Promise<{
        name: string;
        phone: string;
        password: string;
        address: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        id: number;
    }>;
}
