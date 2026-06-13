import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        category: {
            name: string;
            id: number;
        };
    } & {
        name: string;
        id: number;
        description: string | null;
        price: number;
        imageUrl: string | null;
        categoryId: number;
    })[]>;
    findOne(id: number): Promise<{
        category: {
            name: string;
            id: number;
        };
    } & {
        name: string;
        id: number;
        description: string | null;
        price: number;
        imageUrl: string | null;
        categoryId: number;
    }>;
    create(dto: CreateProductDto): Promise<{
        category: {
            name: string;
            id: number;
        };
    } & {
        name: string;
        id: number;
        description: string | null;
        price: number;
        imageUrl: string | null;
        categoryId: number;
    }>;
    update(id: number, dto: UpdateProductDto): Promise<{
        category: {
            name: string;
            id: number;
        };
    } & {
        name: string;
        id: number;
        description: string | null;
        price: number;
        imageUrl: string | null;
        categoryId: number;
    }>;
    remove(id: number): Promise<{
        name: string;
        id: number;
        description: string | null;
        price: number;
        imageUrl: string | null;
        categoryId: number;
    }>;
}
