import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { UpdateIngredientDto } from './dto/update-ingredient.dto';
export declare class IngredientsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Prisma.PrismaPromise<{
        name: string;
        id: number;
        price: number;
    }[]>;
    findOne(id: number): Promise<{
        name: string;
        id: number;
        price: number;
    }>;
    create(dto: CreateIngredientDto): Promise<{
        name: string;
        id: number;
        price: number;
    }>;
    update(id: number, dto: UpdateIngredientDto): Promise<{
        name: string;
        id: number;
        price: number;
    }>;
    remove(id: number): Promise<{
        name: string;
        id: number;
        price: number;
    }>;
}
