import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type IngredientModel = runtime.Types.Result.DefaultSelection<Prisma.$IngredientPayload>;
export type AggregateIngredient = {
    _count: IngredientCountAggregateOutputType | null;
    _avg: IngredientAvgAggregateOutputType | null;
    _sum: IngredientSumAggregateOutputType | null;
    _min: IngredientMinAggregateOutputType | null;
    _max: IngredientMaxAggregateOutputType | null;
};
export type IngredientAvgAggregateOutputType = {
    id: number | null;
    price: number | null;
};
export type IngredientSumAggregateOutputType = {
    id: number | null;
    price: number | null;
};
export type IngredientMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    price: number | null;
};
export type IngredientMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    price: number | null;
};
export type IngredientCountAggregateOutputType = {
    id: number;
    name: number;
    price: number;
    _all: number;
};
export type IngredientAvgAggregateInputType = {
    id?: true;
    price?: true;
};
export type IngredientSumAggregateInputType = {
    id?: true;
    price?: true;
};
export type IngredientMinAggregateInputType = {
    id?: true;
    name?: true;
    price?: true;
};
export type IngredientMaxAggregateInputType = {
    id?: true;
    name?: true;
    price?: true;
};
export type IngredientCountAggregateInputType = {
    id?: true;
    name?: true;
    price?: true;
    _all?: true;
};
export type IngredientAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.IngredientWhereInput;
    orderBy?: Prisma.IngredientOrderByWithRelationInput | Prisma.IngredientOrderByWithRelationInput[];
    cursor?: Prisma.IngredientWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | IngredientCountAggregateInputType;
    _avg?: IngredientAvgAggregateInputType;
    _sum?: IngredientSumAggregateInputType;
    _min?: IngredientMinAggregateInputType;
    _max?: IngredientMaxAggregateInputType;
};
export type GetIngredientAggregateType<T extends IngredientAggregateArgs> = {
    [P in keyof T & keyof AggregateIngredient]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateIngredient[P]> : Prisma.GetScalarType<T[P], AggregateIngredient[P]>;
};
export type IngredientGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.IngredientWhereInput;
    orderBy?: Prisma.IngredientOrderByWithAggregationInput | Prisma.IngredientOrderByWithAggregationInput[];
    by: Prisma.IngredientScalarFieldEnum[] | Prisma.IngredientScalarFieldEnum;
    having?: Prisma.IngredientScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: IngredientCountAggregateInputType | true;
    _avg?: IngredientAvgAggregateInputType;
    _sum?: IngredientSumAggregateInputType;
    _min?: IngredientMinAggregateInputType;
    _max?: IngredientMaxAggregateInputType;
};
export type IngredientGroupByOutputType = {
    id: number;
    name: string;
    price: number;
    _count: IngredientCountAggregateOutputType | null;
    _avg: IngredientAvgAggregateOutputType | null;
    _sum: IngredientSumAggregateOutputType | null;
    _min: IngredientMinAggregateOutputType | null;
    _max: IngredientMaxAggregateOutputType | null;
};
export type GetIngredientGroupByPayload<T extends IngredientGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<IngredientGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof IngredientGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], IngredientGroupByOutputType[P]> : Prisma.GetScalarType<T[P], IngredientGroupByOutputType[P]>;
}>>;
export type IngredientWhereInput = {
    AND?: Prisma.IngredientWhereInput | Prisma.IngredientWhereInput[];
    OR?: Prisma.IngredientWhereInput[];
    NOT?: Prisma.IngredientWhereInput | Prisma.IngredientWhereInput[];
    id?: Prisma.IntFilter<"Ingredient"> | number;
    name?: Prisma.StringFilter<"Ingredient"> | string;
    price?: Prisma.FloatFilter<"Ingredient"> | number;
    orderItemIngredients?: Prisma.OrderItemIngredientListRelationFilter;
};
export type IngredientOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    orderItemIngredients?: Prisma.OrderItemIngredientOrderByRelationAggregateInput;
};
export type IngredientWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.IngredientWhereInput | Prisma.IngredientWhereInput[];
    OR?: Prisma.IngredientWhereInput[];
    NOT?: Prisma.IngredientWhereInput | Prisma.IngredientWhereInput[];
    name?: Prisma.StringFilter<"Ingredient"> | string;
    price?: Prisma.FloatFilter<"Ingredient"> | number;
    orderItemIngredients?: Prisma.OrderItemIngredientListRelationFilter;
}, "id">;
export type IngredientOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    _count?: Prisma.IngredientCountOrderByAggregateInput;
    _avg?: Prisma.IngredientAvgOrderByAggregateInput;
    _max?: Prisma.IngredientMaxOrderByAggregateInput;
    _min?: Prisma.IngredientMinOrderByAggregateInput;
    _sum?: Prisma.IngredientSumOrderByAggregateInput;
};
export type IngredientScalarWhereWithAggregatesInput = {
    AND?: Prisma.IngredientScalarWhereWithAggregatesInput | Prisma.IngredientScalarWhereWithAggregatesInput[];
    OR?: Prisma.IngredientScalarWhereWithAggregatesInput[];
    NOT?: Prisma.IngredientScalarWhereWithAggregatesInput | Prisma.IngredientScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Ingredient"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Ingredient"> | string;
    price?: Prisma.FloatWithAggregatesFilter<"Ingredient"> | number;
};
export type IngredientCreateInput = {
    name: string;
    price: number;
    orderItemIngredients?: Prisma.OrderItemIngredientCreateNestedManyWithoutIngredientInput;
};
export type IngredientUncheckedCreateInput = {
    id?: number;
    name: string;
    price: number;
    orderItemIngredients?: Prisma.OrderItemIngredientUncheckedCreateNestedManyWithoutIngredientInput;
};
export type IngredientUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.FloatFieldUpdateOperationsInput | number;
    orderItemIngredients?: Prisma.OrderItemIngredientUpdateManyWithoutIngredientNestedInput;
};
export type IngredientUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.FloatFieldUpdateOperationsInput | number;
    orderItemIngredients?: Prisma.OrderItemIngredientUncheckedUpdateManyWithoutIngredientNestedInput;
};
export type IngredientCreateManyInput = {
    id?: number;
    name: string;
    price: number;
};
export type IngredientUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type IngredientUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type IngredientCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
};
export type IngredientAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
};
export type IngredientMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
};
export type IngredientMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
};
export type IngredientSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
};
export type IngredientScalarRelationFilter = {
    is?: Prisma.IngredientWhereInput;
    isNot?: Prisma.IngredientWhereInput;
};
export type IngredientCreateNestedOneWithoutOrderItemIngredientsInput = {
    create?: Prisma.XOR<Prisma.IngredientCreateWithoutOrderItemIngredientsInput, Prisma.IngredientUncheckedCreateWithoutOrderItemIngredientsInput>;
    connectOrCreate?: Prisma.IngredientCreateOrConnectWithoutOrderItemIngredientsInput;
    connect?: Prisma.IngredientWhereUniqueInput;
};
export type IngredientUpdateOneRequiredWithoutOrderItemIngredientsNestedInput = {
    create?: Prisma.XOR<Prisma.IngredientCreateWithoutOrderItemIngredientsInput, Prisma.IngredientUncheckedCreateWithoutOrderItemIngredientsInput>;
    connectOrCreate?: Prisma.IngredientCreateOrConnectWithoutOrderItemIngredientsInput;
    upsert?: Prisma.IngredientUpsertWithoutOrderItemIngredientsInput;
    connect?: Prisma.IngredientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.IngredientUpdateToOneWithWhereWithoutOrderItemIngredientsInput, Prisma.IngredientUpdateWithoutOrderItemIngredientsInput>, Prisma.IngredientUncheckedUpdateWithoutOrderItemIngredientsInput>;
};
export type IngredientCreateWithoutOrderItemIngredientsInput = {
    name: string;
    price: number;
};
export type IngredientUncheckedCreateWithoutOrderItemIngredientsInput = {
    id?: number;
    name: string;
    price: number;
};
export type IngredientCreateOrConnectWithoutOrderItemIngredientsInput = {
    where: Prisma.IngredientWhereUniqueInput;
    create: Prisma.XOR<Prisma.IngredientCreateWithoutOrderItemIngredientsInput, Prisma.IngredientUncheckedCreateWithoutOrderItemIngredientsInput>;
};
export type IngredientUpsertWithoutOrderItemIngredientsInput = {
    update: Prisma.XOR<Prisma.IngredientUpdateWithoutOrderItemIngredientsInput, Prisma.IngredientUncheckedUpdateWithoutOrderItemIngredientsInput>;
    create: Prisma.XOR<Prisma.IngredientCreateWithoutOrderItemIngredientsInput, Prisma.IngredientUncheckedCreateWithoutOrderItemIngredientsInput>;
    where?: Prisma.IngredientWhereInput;
};
export type IngredientUpdateToOneWithWhereWithoutOrderItemIngredientsInput = {
    where?: Prisma.IngredientWhereInput;
    data: Prisma.XOR<Prisma.IngredientUpdateWithoutOrderItemIngredientsInput, Prisma.IngredientUncheckedUpdateWithoutOrderItemIngredientsInput>;
};
export type IngredientUpdateWithoutOrderItemIngredientsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type IngredientUncheckedUpdateWithoutOrderItemIngredientsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type IngredientCountOutputType = {
    orderItemIngredients: number;
};
export type IngredientCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orderItemIngredients?: boolean | IngredientCountOutputTypeCountOrderItemIngredientsArgs;
};
export type IngredientCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientCountOutputTypeSelect<ExtArgs> | null;
};
export type IngredientCountOutputTypeCountOrderItemIngredientsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderItemIngredientWhereInput;
};
export type IngredientSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    price?: boolean;
    orderItemIngredients?: boolean | Prisma.Ingredient$orderItemIngredientsArgs<ExtArgs>;
    _count?: boolean | Prisma.IngredientCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ingredient"]>;
export type IngredientSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    price?: boolean;
}, ExtArgs["result"]["ingredient"]>;
export type IngredientSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    price?: boolean;
}, ExtArgs["result"]["ingredient"]>;
export type IngredientSelectScalar = {
    id?: boolean;
    name?: boolean;
    price?: boolean;
};
export type IngredientOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "price", ExtArgs["result"]["ingredient"]>;
export type IngredientInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orderItemIngredients?: boolean | Prisma.Ingredient$orderItemIngredientsArgs<ExtArgs>;
    _count?: boolean | Prisma.IngredientCountOutputTypeDefaultArgs<ExtArgs>;
};
export type IngredientIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type IngredientIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $IngredientPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Ingredient";
    objects: {
        orderItemIngredients: Prisma.$OrderItemIngredientPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        price: number;
    }, ExtArgs["result"]["ingredient"]>;
    composites: {};
};
export type IngredientGetPayload<S extends boolean | null | undefined | IngredientDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$IngredientPayload, S>;
export type IngredientCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<IngredientFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: IngredientCountAggregateInputType | true;
};
export interface IngredientDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Ingredient'];
        meta: {
            name: 'Ingredient';
        };
    };
    findUnique<T extends IngredientFindUniqueArgs>(args: Prisma.SelectSubset<T, IngredientFindUniqueArgs<ExtArgs>>): Prisma.Prisma__IngredientClient<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends IngredientFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, IngredientFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__IngredientClient<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends IngredientFindFirstArgs>(args?: Prisma.SelectSubset<T, IngredientFindFirstArgs<ExtArgs>>): Prisma.Prisma__IngredientClient<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends IngredientFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, IngredientFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__IngredientClient<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends IngredientFindManyArgs>(args?: Prisma.SelectSubset<T, IngredientFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends IngredientCreateArgs>(args: Prisma.SelectSubset<T, IngredientCreateArgs<ExtArgs>>): Prisma.Prisma__IngredientClient<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends IngredientCreateManyArgs>(args?: Prisma.SelectSubset<T, IngredientCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends IngredientCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, IngredientCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends IngredientDeleteArgs>(args: Prisma.SelectSubset<T, IngredientDeleteArgs<ExtArgs>>): Prisma.Prisma__IngredientClient<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends IngredientUpdateArgs>(args: Prisma.SelectSubset<T, IngredientUpdateArgs<ExtArgs>>): Prisma.Prisma__IngredientClient<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends IngredientDeleteManyArgs>(args?: Prisma.SelectSubset<T, IngredientDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends IngredientUpdateManyArgs>(args: Prisma.SelectSubset<T, IngredientUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends IngredientUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, IngredientUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends IngredientUpsertArgs>(args: Prisma.SelectSubset<T, IngredientUpsertArgs<ExtArgs>>): Prisma.Prisma__IngredientClient<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends IngredientCountArgs>(args?: Prisma.Subset<T, IngredientCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], IngredientCountAggregateOutputType> : number>;
    aggregate<T extends IngredientAggregateArgs>(args: Prisma.Subset<T, IngredientAggregateArgs>): Prisma.PrismaPromise<GetIngredientAggregateType<T>>;
    groupBy<T extends IngredientGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: IngredientGroupByArgs['orderBy'];
    } : {
        orderBy?: IngredientGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, IngredientGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIngredientGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: IngredientFieldRefs;
}
export interface Prisma__IngredientClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    orderItemIngredients<T extends Prisma.Ingredient$orderItemIngredientsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Ingredient$orderItemIngredientsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface IngredientFieldRefs {
    readonly id: Prisma.FieldRef<"Ingredient", 'Int'>;
    readonly name: Prisma.FieldRef<"Ingredient", 'String'>;
    readonly price: Prisma.FieldRef<"Ingredient", 'Float'>;
}
export type IngredientFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelect<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    include?: Prisma.IngredientInclude<ExtArgs> | null;
    where: Prisma.IngredientWhereUniqueInput;
};
export type IngredientFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelect<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    include?: Prisma.IngredientInclude<ExtArgs> | null;
    where: Prisma.IngredientWhereUniqueInput;
};
export type IngredientFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelect<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    include?: Prisma.IngredientInclude<ExtArgs> | null;
    where?: Prisma.IngredientWhereInput;
    orderBy?: Prisma.IngredientOrderByWithRelationInput | Prisma.IngredientOrderByWithRelationInput[];
    cursor?: Prisma.IngredientWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.IngredientScalarFieldEnum | Prisma.IngredientScalarFieldEnum[];
};
export type IngredientFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelect<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    include?: Prisma.IngredientInclude<ExtArgs> | null;
    where?: Prisma.IngredientWhereInput;
    orderBy?: Prisma.IngredientOrderByWithRelationInput | Prisma.IngredientOrderByWithRelationInput[];
    cursor?: Prisma.IngredientWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.IngredientScalarFieldEnum | Prisma.IngredientScalarFieldEnum[];
};
export type IngredientFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelect<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    include?: Prisma.IngredientInclude<ExtArgs> | null;
    where?: Prisma.IngredientWhereInput;
    orderBy?: Prisma.IngredientOrderByWithRelationInput | Prisma.IngredientOrderByWithRelationInput[];
    cursor?: Prisma.IngredientWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.IngredientScalarFieldEnum | Prisma.IngredientScalarFieldEnum[];
};
export type IngredientCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelect<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    include?: Prisma.IngredientInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.IngredientCreateInput, Prisma.IngredientUncheckedCreateInput>;
};
export type IngredientCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.IngredientCreateManyInput | Prisma.IngredientCreateManyInput[];
    skipDuplicates?: boolean;
};
export type IngredientCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    data: Prisma.IngredientCreateManyInput | Prisma.IngredientCreateManyInput[];
    skipDuplicates?: boolean;
};
export type IngredientUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelect<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    include?: Prisma.IngredientInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.IngredientUpdateInput, Prisma.IngredientUncheckedUpdateInput>;
    where: Prisma.IngredientWhereUniqueInput;
};
export type IngredientUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.IngredientUpdateManyMutationInput, Prisma.IngredientUncheckedUpdateManyInput>;
    where?: Prisma.IngredientWhereInput;
    limit?: number;
};
export type IngredientUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.IngredientUpdateManyMutationInput, Prisma.IngredientUncheckedUpdateManyInput>;
    where?: Prisma.IngredientWhereInput;
    limit?: number;
};
export type IngredientUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelect<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    include?: Prisma.IngredientInclude<ExtArgs> | null;
    where: Prisma.IngredientWhereUniqueInput;
    create: Prisma.XOR<Prisma.IngredientCreateInput, Prisma.IngredientUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.IngredientUpdateInput, Prisma.IngredientUncheckedUpdateInput>;
};
export type IngredientDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelect<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    include?: Prisma.IngredientInclude<ExtArgs> | null;
    where: Prisma.IngredientWhereUniqueInput;
};
export type IngredientDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.IngredientWhereInput;
    limit?: number;
};
export type Ingredient$orderItemIngredientsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemIngredientSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemIngredientOmit<ExtArgs> | null;
    include?: Prisma.OrderItemIngredientInclude<ExtArgs> | null;
    where?: Prisma.OrderItemIngredientWhereInput;
    orderBy?: Prisma.OrderItemIngredientOrderByWithRelationInput | Prisma.OrderItemIngredientOrderByWithRelationInput[];
    cursor?: Prisma.OrderItemIngredientWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderItemIngredientScalarFieldEnum | Prisma.OrderItemIngredientScalarFieldEnum[];
};
export type IngredientDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngredientSelect<ExtArgs> | null;
    omit?: Prisma.IngredientOmit<ExtArgs> | null;
    include?: Prisma.IngredientInclude<ExtArgs> | null;
};
