import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type OrderItemIngredientModel = runtime.Types.Result.DefaultSelection<Prisma.$OrderItemIngredientPayload>;
export type AggregateOrderItemIngredient = {
    _count: OrderItemIngredientCountAggregateOutputType | null;
    _avg: OrderItemIngredientAvgAggregateOutputType | null;
    _sum: OrderItemIngredientSumAggregateOutputType | null;
    _min: OrderItemIngredientMinAggregateOutputType | null;
    _max: OrderItemIngredientMaxAggregateOutputType | null;
};
export type OrderItemIngredientAvgAggregateOutputType = {
    id: number | null;
    orderItemId: number | null;
    ingredientId: number | null;
};
export type OrderItemIngredientSumAggregateOutputType = {
    id: number | null;
    orderItemId: number | null;
    ingredientId: number | null;
};
export type OrderItemIngredientMinAggregateOutputType = {
    id: number | null;
    orderItemId: number | null;
    ingredientId: number | null;
};
export type OrderItemIngredientMaxAggregateOutputType = {
    id: number | null;
    orderItemId: number | null;
    ingredientId: number | null;
};
export type OrderItemIngredientCountAggregateOutputType = {
    id: number;
    orderItemId: number;
    ingredientId: number;
    _all: number;
};
export type OrderItemIngredientAvgAggregateInputType = {
    id?: true;
    orderItemId?: true;
    ingredientId?: true;
};
export type OrderItemIngredientSumAggregateInputType = {
    id?: true;
    orderItemId?: true;
    ingredientId?: true;
};
export type OrderItemIngredientMinAggregateInputType = {
    id?: true;
    orderItemId?: true;
    ingredientId?: true;
};
export type OrderItemIngredientMaxAggregateInputType = {
    id?: true;
    orderItemId?: true;
    ingredientId?: true;
};
export type OrderItemIngredientCountAggregateInputType = {
    id?: true;
    orderItemId?: true;
    ingredientId?: true;
    _all?: true;
};
export type OrderItemIngredientAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderItemIngredientWhereInput;
    orderBy?: Prisma.OrderItemIngredientOrderByWithRelationInput | Prisma.OrderItemIngredientOrderByWithRelationInput[];
    cursor?: Prisma.OrderItemIngredientWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | OrderItemIngredientCountAggregateInputType;
    _avg?: OrderItemIngredientAvgAggregateInputType;
    _sum?: OrderItemIngredientSumAggregateInputType;
    _min?: OrderItemIngredientMinAggregateInputType;
    _max?: OrderItemIngredientMaxAggregateInputType;
};
export type GetOrderItemIngredientAggregateType<T extends OrderItemIngredientAggregateArgs> = {
    [P in keyof T & keyof AggregateOrderItemIngredient]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateOrderItemIngredient[P]> : Prisma.GetScalarType<T[P], AggregateOrderItemIngredient[P]>;
};
export type OrderItemIngredientGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderItemIngredientWhereInput;
    orderBy?: Prisma.OrderItemIngredientOrderByWithAggregationInput | Prisma.OrderItemIngredientOrderByWithAggregationInput[];
    by: Prisma.OrderItemIngredientScalarFieldEnum[] | Prisma.OrderItemIngredientScalarFieldEnum;
    having?: Prisma.OrderItemIngredientScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: OrderItemIngredientCountAggregateInputType | true;
    _avg?: OrderItemIngredientAvgAggregateInputType;
    _sum?: OrderItemIngredientSumAggregateInputType;
    _min?: OrderItemIngredientMinAggregateInputType;
    _max?: OrderItemIngredientMaxAggregateInputType;
};
export type OrderItemIngredientGroupByOutputType = {
    id: number;
    orderItemId: number;
    ingredientId: number;
    _count: OrderItemIngredientCountAggregateOutputType | null;
    _avg: OrderItemIngredientAvgAggregateOutputType | null;
    _sum: OrderItemIngredientSumAggregateOutputType | null;
    _min: OrderItemIngredientMinAggregateOutputType | null;
    _max: OrderItemIngredientMaxAggregateOutputType | null;
};
export type GetOrderItemIngredientGroupByPayload<T extends OrderItemIngredientGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<OrderItemIngredientGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof OrderItemIngredientGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], OrderItemIngredientGroupByOutputType[P]> : Prisma.GetScalarType<T[P], OrderItemIngredientGroupByOutputType[P]>;
}>>;
export type OrderItemIngredientWhereInput = {
    AND?: Prisma.OrderItemIngredientWhereInput | Prisma.OrderItemIngredientWhereInput[];
    OR?: Prisma.OrderItemIngredientWhereInput[];
    NOT?: Prisma.OrderItemIngredientWhereInput | Prisma.OrderItemIngredientWhereInput[];
    id?: Prisma.IntFilter<"OrderItemIngredient"> | number;
    orderItemId?: Prisma.IntFilter<"OrderItemIngredient"> | number;
    ingredientId?: Prisma.IntFilter<"OrderItemIngredient"> | number;
    orderItem?: Prisma.XOR<Prisma.OrderItemScalarRelationFilter, Prisma.OrderItemWhereInput>;
    ingredient?: Prisma.XOR<Prisma.IngredientScalarRelationFilter, Prisma.IngredientWhereInput>;
};
export type OrderItemIngredientOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    orderItemId?: Prisma.SortOrder;
    ingredientId?: Prisma.SortOrder;
    orderItem?: Prisma.OrderItemOrderByWithRelationInput;
    ingredient?: Prisma.IngredientOrderByWithRelationInput;
};
export type OrderItemIngredientWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.OrderItemIngredientWhereInput | Prisma.OrderItemIngredientWhereInput[];
    OR?: Prisma.OrderItemIngredientWhereInput[];
    NOT?: Prisma.OrderItemIngredientWhereInput | Prisma.OrderItemIngredientWhereInput[];
    orderItemId?: Prisma.IntFilter<"OrderItemIngredient"> | number;
    ingredientId?: Prisma.IntFilter<"OrderItemIngredient"> | number;
    orderItem?: Prisma.XOR<Prisma.OrderItemScalarRelationFilter, Prisma.OrderItemWhereInput>;
    ingredient?: Prisma.XOR<Prisma.IngredientScalarRelationFilter, Prisma.IngredientWhereInput>;
}, "id">;
export type OrderItemIngredientOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    orderItemId?: Prisma.SortOrder;
    ingredientId?: Prisma.SortOrder;
    _count?: Prisma.OrderItemIngredientCountOrderByAggregateInput;
    _avg?: Prisma.OrderItemIngredientAvgOrderByAggregateInput;
    _max?: Prisma.OrderItemIngredientMaxOrderByAggregateInput;
    _min?: Prisma.OrderItemIngredientMinOrderByAggregateInput;
    _sum?: Prisma.OrderItemIngredientSumOrderByAggregateInput;
};
export type OrderItemIngredientScalarWhereWithAggregatesInput = {
    AND?: Prisma.OrderItemIngredientScalarWhereWithAggregatesInput | Prisma.OrderItemIngredientScalarWhereWithAggregatesInput[];
    OR?: Prisma.OrderItemIngredientScalarWhereWithAggregatesInput[];
    NOT?: Prisma.OrderItemIngredientScalarWhereWithAggregatesInput | Prisma.OrderItemIngredientScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"OrderItemIngredient"> | number;
    orderItemId?: Prisma.IntWithAggregatesFilter<"OrderItemIngredient"> | number;
    ingredientId?: Prisma.IntWithAggregatesFilter<"OrderItemIngredient"> | number;
};
export type OrderItemIngredientCreateInput = {
    orderItem: Prisma.OrderItemCreateNestedOneWithoutIngredientsInput;
    ingredient: Prisma.IngredientCreateNestedOneWithoutOrderItemIngredientsInput;
};
export type OrderItemIngredientUncheckedCreateInput = {
    id?: number;
    orderItemId: number;
    ingredientId: number;
};
export type OrderItemIngredientUpdateInput = {
    orderItem?: Prisma.OrderItemUpdateOneRequiredWithoutIngredientsNestedInput;
    ingredient?: Prisma.IngredientUpdateOneRequiredWithoutOrderItemIngredientsNestedInput;
};
export type OrderItemIngredientUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderItemId?: Prisma.IntFieldUpdateOperationsInput | number;
    ingredientId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type OrderItemIngredientCreateManyInput = {
    id?: number;
    orderItemId: number;
    ingredientId: number;
};
export type OrderItemIngredientUpdateManyMutationInput = {};
export type OrderItemIngredientUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderItemId?: Prisma.IntFieldUpdateOperationsInput | number;
    ingredientId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type OrderItemIngredientListRelationFilter = {
    every?: Prisma.OrderItemIngredientWhereInput;
    some?: Prisma.OrderItemIngredientWhereInput;
    none?: Prisma.OrderItemIngredientWhereInput;
};
export type OrderItemIngredientOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type OrderItemIngredientCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderItemId?: Prisma.SortOrder;
    ingredientId?: Prisma.SortOrder;
};
export type OrderItemIngredientAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderItemId?: Prisma.SortOrder;
    ingredientId?: Prisma.SortOrder;
};
export type OrderItemIngredientMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderItemId?: Prisma.SortOrder;
    ingredientId?: Prisma.SortOrder;
};
export type OrderItemIngredientMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderItemId?: Prisma.SortOrder;
    ingredientId?: Prisma.SortOrder;
};
export type OrderItemIngredientSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderItemId?: Prisma.SortOrder;
    ingredientId?: Prisma.SortOrder;
};
export type OrderItemIngredientCreateNestedManyWithoutIngredientInput = {
    create?: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutIngredientInput, Prisma.OrderItemIngredientUncheckedCreateWithoutIngredientInput> | Prisma.OrderItemIngredientCreateWithoutIngredientInput[] | Prisma.OrderItemIngredientUncheckedCreateWithoutIngredientInput[];
    connectOrCreate?: Prisma.OrderItemIngredientCreateOrConnectWithoutIngredientInput | Prisma.OrderItemIngredientCreateOrConnectWithoutIngredientInput[];
    createMany?: Prisma.OrderItemIngredientCreateManyIngredientInputEnvelope;
    connect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
};
export type OrderItemIngredientUncheckedCreateNestedManyWithoutIngredientInput = {
    create?: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutIngredientInput, Prisma.OrderItemIngredientUncheckedCreateWithoutIngredientInput> | Prisma.OrderItemIngredientCreateWithoutIngredientInput[] | Prisma.OrderItemIngredientUncheckedCreateWithoutIngredientInput[];
    connectOrCreate?: Prisma.OrderItemIngredientCreateOrConnectWithoutIngredientInput | Prisma.OrderItemIngredientCreateOrConnectWithoutIngredientInput[];
    createMany?: Prisma.OrderItemIngredientCreateManyIngredientInputEnvelope;
    connect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
};
export type OrderItemIngredientUpdateManyWithoutIngredientNestedInput = {
    create?: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutIngredientInput, Prisma.OrderItemIngredientUncheckedCreateWithoutIngredientInput> | Prisma.OrderItemIngredientCreateWithoutIngredientInput[] | Prisma.OrderItemIngredientUncheckedCreateWithoutIngredientInput[];
    connectOrCreate?: Prisma.OrderItemIngredientCreateOrConnectWithoutIngredientInput | Prisma.OrderItemIngredientCreateOrConnectWithoutIngredientInput[];
    upsert?: Prisma.OrderItemIngredientUpsertWithWhereUniqueWithoutIngredientInput | Prisma.OrderItemIngredientUpsertWithWhereUniqueWithoutIngredientInput[];
    createMany?: Prisma.OrderItemIngredientCreateManyIngredientInputEnvelope;
    set?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    disconnect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    delete?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    connect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    update?: Prisma.OrderItemIngredientUpdateWithWhereUniqueWithoutIngredientInput | Prisma.OrderItemIngredientUpdateWithWhereUniqueWithoutIngredientInput[];
    updateMany?: Prisma.OrderItemIngredientUpdateManyWithWhereWithoutIngredientInput | Prisma.OrderItemIngredientUpdateManyWithWhereWithoutIngredientInput[];
    deleteMany?: Prisma.OrderItemIngredientScalarWhereInput | Prisma.OrderItemIngredientScalarWhereInput[];
};
export type OrderItemIngredientUncheckedUpdateManyWithoutIngredientNestedInput = {
    create?: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutIngredientInput, Prisma.OrderItemIngredientUncheckedCreateWithoutIngredientInput> | Prisma.OrderItemIngredientCreateWithoutIngredientInput[] | Prisma.OrderItemIngredientUncheckedCreateWithoutIngredientInput[];
    connectOrCreate?: Prisma.OrderItemIngredientCreateOrConnectWithoutIngredientInput | Prisma.OrderItemIngredientCreateOrConnectWithoutIngredientInput[];
    upsert?: Prisma.OrderItemIngredientUpsertWithWhereUniqueWithoutIngredientInput | Prisma.OrderItemIngredientUpsertWithWhereUniqueWithoutIngredientInput[];
    createMany?: Prisma.OrderItemIngredientCreateManyIngredientInputEnvelope;
    set?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    disconnect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    delete?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    connect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    update?: Prisma.OrderItemIngredientUpdateWithWhereUniqueWithoutIngredientInput | Prisma.OrderItemIngredientUpdateWithWhereUniqueWithoutIngredientInput[];
    updateMany?: Prisma.OrderItemIngredientUpdateManyWithWhereWithoutIngredientInput | Prisma.OrderItemIngredientUpdateManyWithWhereWithoutIngredientInput[];
    deleteMany?: Prisma.OrderItemIngredientScalarWhereInput | Prisma.OrderItemIngredientScalarWhereInput[];
};
export type OrderItemIngredientCreateNestedManyWithoutOrderItemInput = {
    create?: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutOrderItemInput, Prisma.OrderItemIngredientUncheckedCreateWithoutOrderItemInput> | Prisma.OrderItemIngredientCreateWithoutOrderItemInput[] | Prisma.OrderItemIngredientUncheckedCreateWithoutOrderItemInput[];
    connectOrCreate?: Prisma.OrderItemIngredientCreateOrConnectWithoutOrderItemInput | Prisma.OrderItemIngredientCreateOrConnectWithoutOrderItemInput[];
    createMany?: Prisma.OrderItemIngredientCreateManyOrderItemInputEnvelope;
    connect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
};
export type OrderItemIngredientUncheckedCreateNestedManyWithoutOrderItemInput = {
    create?: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutOrderItemInput, Prisma.OrderItemIngredientUncheckedCreateWithoutOrderItemInput> | Prisma.OrderItemIngredientCreateWithoutOrderItemInput[] | Prisma.OrderItemIngredientUncheckedCreateWithoutOrderItemInput[];
    connectOrCreate?: Prisma.OrderItemIngredientCreateOrConnectWithoutOrderItemInput | Prisma.OrderItemIngredientCreateOrConnectWithoutOrderItemInput[];
    createMany?: Prisma.OrderItemIngredientCreateManyOrderItemInputEnvelope;
    connect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
};
export type OrderItemIngredientUpdateManyWithoutOrderItemNestedInput = {
    create?: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutOrderItemInput, Prisma.OrderItemIngredientUncheckedCreateWithoutOrderItemInput> | Prisma.OrderItemIngredientCreateWithoutOrderItemInput[] | Prisma.OrderItemIngredientUncheckedCreateWithoutOrderItemInput[];
    connectOrCreate?: Prisma.OrderItemIngredientCreateOrConnectWithoutOrderItemInput | Prisma.OrderItemIngredientCreateOrConnectWithoutOrderItemInput[];
    upsert?: Prisma.OrderItemIngredientUpsertWithWhereUniqueWithoutOrderItemInput | Prisma.OrderItemIngredientUpsertWithWhereUniqueWithoutOrderItemInput[];
    createMany?: Prisma.OrderItemIngredientCreateManyOrderItemInputEnvelope;
    set?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    disconnect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    delete?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    connect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    update?: Prisma.OrderItemIngredientUpdateWithWhereUniqueWithoutOrderItemInput | Prisma.OrderItemIngredientUpdateWithWhereUniqueWithoutOrderItemInput[];
    updateMany?: Prisma.OrderItemIngredientUpdateManyWithWhereWithoutOrderItemInput | Prisma.OrderItemIngredientUpdateManyWithWhereWithoutOrderItemInput[];
    deleteMany?: Prisma.OrderItemIngredientScalarWhereInput | Prisma.OrderItemIngredientScalarWhereInput[];
};
export type OrderItemIngredientUncheckedUpdateManyWithoutOrderItemNestedInput = {
    create?: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutOrderItemInput, Prisma.OrderItemIngredientUncheckedCreateWithoutOrderItemInput> | Prisma.OrderItemIngredientCreateWithoutOrderItemInput[] | Prisma.OrderItemIngredientUncheckedCreateWithoutOrderItemInput[];
    connectOrCreate?: Prisma.OrderItemIngredientCreateOrConnectWithoutOrderItemInput | Prisma.OrderItemIngredientCreateOrConnectWithoutOrderItemInput[];
    upsert?: Prisma.OrderItemIngredientUpsertWithWhereUniqueWithoutOrderItemInput | Prisma.OrderItemIngredientUpsertWithWhereUniqueWithoutOrderItemInput[];
    createMany?: Prisma.OrderItemIngredientCreateManyOrderItemInputEnvelope;
    set?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    disconnect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    delete?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    connect?: Prisma.OrderItemIngredientWhereUniqueInput | Prisma.OrderItemIngredientWhereUniqueInput[];
    update?: Prisma.OrderItemIngredientUpdateWithWhereUniqueWithoutOrderItemInput | Prisma.OrderItemIngredientUpdateWithWhereUniqueWithoutOrderItemInput[];
    updateMany?: Prisma.OrderItemIngredientUpdateManyWithWhereWithoutOrderItemInput | Prisma.OrderItemIngredientUpdateManyWithWhereWithoutOrderItemInput[];
    deleteMany?: Prisma.OrderItemIngredientScalarWhereInput | Prisma.OrderItemIngredientScalarWhereInput[];
};
export type OrderItemIngredientCreateWithoutIngredientInput = {
    orderItem: Prisma.OrderItemCreateNestedOneWithoutIngredientsInput;
};
export type OrderItemIngredientUncheckedCreateWithoutIngredientInput = {
    id?: number;
    orderItemId: number;
};
export type OrderItemIngredientCreateOrConnectWithoutIngredientInput = {
    where: Prisma.OrderItemIngredientWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutIngredientInput, Prisma.OrderItemIngredientUncheckedCreateWithoutIngredientInput>;
};
export type OrderItemIngredientCreateManyIngredientInputEnvelope = {
    data: Prisma.OrderItemIngredientCreateManyIngredientInput | Prisma.OrderItemIngredientCreateManyIngredientInput[];
    skipDuplicates?: boolean;
};
export type OrderItemIngredientUpsertWithWhereUniqueWithoutIngredientInput = {
    where: Prisma.OrderItemIngredientWhereUniqueInput;
    update: Prisma.XOR<Prisma.OrderItemIngredientUpdateWithoutIngredientInput, Prisma.OrderItemIngredientUncheckedUpdateWithoutIngredientInput>;
    create: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutIngredientInput, Prisma.OrderItemIngredientUncheckedCreateWithoutIngredientInput>;
};
export type OrderItemIngredientUpdateWithWhereUniqueWithoutIngredientInput = {
    where: Prisma.OrderItemIngredientWhereUniqueInput;
    data: Prisma.XOR<Prisma.OrderItemIngredientUpdateWithoutIngredientInput, Prisma.OrderItemIngredientUncheckedUpdateWithoutIngredientInput>;
};
export type OrderItemIngredientUpdateManyWithWhereWithoutIngredientInput = {
    where: Prisma.OrderItemIngredientScalarWhereInput;
    data: Prisma.XOR<Prisma.OrderItemIngredientUpdateManyMutationInput, Prisma.OrderItemIngredientUncheckedUpdateManyWithoutIngredientInput>;
};
export type OrderItemIngredientScalarWhereInput = {
    AND?: Prisma.OrderItemIngredientScalarWhereInput | Prisma.OrderItemIngredientScalarWhereInput[];
    OR?: Prisma.OrderItemIngredientScalarWhereInput[];
    NOT?: Prisma.OrderItemIngredientScalarWhereInput | Prisma.OrderItemIngredientScalarWhereInput[];
    id?: Prisma.IntFilter<"OrderItemIngredient"> | number;
    orderItemId?: Prisma.IntFilter<"OrderItemIngredient"> | number;
    ingredientId?: Prisma.IntFilter<"OrderItemIngredient"> | number;
};
export type OrderItemIngredientCreateWithoutOrderItemInput = {
    ingredient: Prisma.IngredientCreateNestedOneWithoutOrderItemIngredientsInput;
};
export type OrderItemIngredientUncheckedCreateWithoutOrderItemInput = {
    id?: number;
    ingredientId: number;
};
export type OrderItemIngredientCreateOrConnectWithoutOrderItemInput = {
    where: Prisma.OrderItemIngredientWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutOrderItemInput, Prisma.OrderItemIngredientUncheckedCreateWithoutOrderItemInput>;
};
export type OrderItemIngredientCreateManyOrderItemInputEnvelope = {
    data: Prisma.OrderItemIngredientCreateManyOrderItemInput | Prisma.OrderItemIngredientCreateManyOrderItemInput[];
    skipDuplicates?: boolean;
};
export type OrderItemIngredientUpsertWithWhereUniqueWithoutOrderItemInput = {
    where: Prisma.OrderItemIngredientWhereUniqueInput;
    update: Prisma.XOR<Prisma.OrderItemIngredientUpdateWithoutOrderItemInput, Prisma.OrderItemIngredientUncheckedUpdateWithoutOrderItemInput>;
    create: Prisma.XOR<Prisma.OrderItemIngredientCreateWithoutOrderItemInput, Prisma.OrderItemIngredientUncheckedCreateWithoutOrderItemInput>;
};
export type OrderItemIngredientUpdateWithWhereUniqueWithoutOrderItemInput = {
    where: Prisma.OrderItemIngredientWhereUniqueInput;
    data: Prisma.XOR<Prisma.OrderItemIngredientUpdateWithoutOrderItemInput, Prisma.OrderItemIngredientUncheckedUpdateWithoutOrderItemInput>;
};
export type OrderItemIngredientUpdateManyWithWhereWithoutOrderItemInput = {
    where: Prisma.OrderItemIngredientScalarWhereInput;
    data: Prisma.XOR<Prisma.OrderItemIngredientUpdateManyMutationInput, Prisma.OrderItemIngredientUncheckedUpdateManyWithoutOrderItemInput>;
};
export type OrderItemIngredientCreateManyIngredientInput = {
    id?: number;
    orderItemId: number;
};
export type OrderItemIngredientUpdateWithoutIngredientInput = {
    orderItem?: Prisma.OrderItemUpdateOneRequiredWithoutIngredientsNestedInput;
};
export type OrderItemIngredientUncheckedUpdateWithoutIngredientInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderItemId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type OrderItemIngredientUncheckedUpdateManyWithoutIngredientInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderItemId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type OrderItemIngredientCreateManyOrderItemInput = {
    id?: number;
    ingredientId: number;
};
export type OrderItemIngredientUpdateWithoutOrderItemInput = {
    ingredient?: Prisma.IngredientUpdateOneRequiredWithoutOrderItemIngredientsNestedInput;
};
export type OrderItemIngredientUncheckedUpdateWithoutOrderItemInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    ingredientId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type OrderItemIngredientUncheckedUpdateManyWithoutOrderItemInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    ingredientId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type OrderItemIngredientSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderItemId?: boolean;
    ingredientId?: boolean;
    orderItem?: boolean | Prisma.OrderItemDefaultArgs<ExtArgs>;
    ingredient?: boolean | Prisma.IngredientDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["orderItemIngredient"]>;
export type OrderItemIngredientSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderItemId?: boolean;
    ingredientId?: boolean;
    orderItem?: boolean | Prisma.OrderItemDefaultArgs<ExtArgs>;
    ingredient?: boolean | Prisma.IngredientDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["orderItemIngredient"]>;
export type OrderItemIngredientSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderItemId?: boolean;
    ingredientId?: boolean;
    orderItem?: boolean | Prisma.OrderItemDefaultArgs<ExtArgs>;
    ingredient?: boolean | Prisma.IngredientDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["orderItemIngredient"]>;
export type OrderItemIngredientSelectScalar = {
    id?: boolean;
    orderItemId?: boolean;
    ingredientId?: boolean;
};
export type OrderItemIngredientOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "orderItemId" | "ingredientId", ExtArgs["result"]["orderItemIngredient"]>;
export type OrderItemIngredientInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orderItem?: boolean | Prisma.OrderItemDefaultArgs<ExtArgs>;
    ingredient?: boolean | Prisma.IngredientDefaultArgs<ExtArgs>;
};
export type OrderItemIngredientIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orderItem?: boolean | Prisma.OrderItemDefaultArgs<ExtArgs>;
    ingredient?: boolean | Prisma.IngredientDefaultArgs<ExtArgs>;
};
export type OrderItemIngredientIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orderItem?: boolean | Prisma.OrderItemDefaultArgs<ExtArgs>;
    ingredient?: boolean | Prisma.IngredientDefaultArgs<ExtArgs>;
};
export type $OrderItemIngredientPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "OrderItemIngredient";
    objects: {
        orderItem: Prisma.$OrderItemPayload<ExtArgs>;
        ingredient: Prisma.$IngredientPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        orderItemId: number;
        ingredientId: number;
    }, ExtArgs["result"]["orderItemIngredient"]>;
    composites: {};
};
export type OrderItemIngredientGetPayload<S extends boolean | null | undefined | OrderItemIngredientDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload, S>;
export type OrderItemIngredientCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<OrderItemIngredientFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: OrderItemIngredientCountAggregateInputType | true;
};
export interface OrderItemIngredientDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['OrderItemIngredient'];
        meta: {
            name: 'OrderItemIngredient';
        };
    };
    findUnique<T extends OrderItemIngredientFindUniqueArgs>(args: Prisma.SelectSubset<T, OrderItemIngredientFindUniqueArgs<ExtArgs>>): Prisma.Prisma__OrderItemIngredientClient<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends OrderItemIngredientFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, OrderItemIngredientFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__OrderItemIngredientClient<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends OrderItemIngredientFindFirstArgs>(args?: Prisma.SelectSubset<T, OrderItemIngredientFindFirstArgs<ExtArgs>>): Prisma.Prisma__OrderItemIngredientClient<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends OrderItemIngredientFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, OrderItemIngredientFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__OrderItemIngredientClient<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends OrderItemIngredientFindManyArgs>(args?: Prisma.SelectSubset<T, OrderItemIngredientFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends OrderItemIngredientCreateArgs>(args: Prisma.SelectSubset<T, OrderItemIngredientCreateArgs<ExtArgs>>): Prisma.Prisma__OrderItemIngredientClient<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends OrderItemIngredientCreateManyArgs>(args?: Prisma.SelectSubset<T, OrderItemIngredientCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends OrderItemIngredientCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, OrderItemIngredientCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends OrderItemIngredientDeleteArgs>(args: Prisma.SelectSubset<T, OrderItemIngredientDeleteArgs<ExtArgs>>): Prisma.Prisma__OrderItemIngredientClient<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends OrderItemIngredientUpdateArgs>(args: Prisma.SelectSubset<T, OrderItemIngredientUpdateArgs<ExtArgs>>): Prisma.Prisma__OrderItemIngredientClient<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends OrderItemIngredientDeleteManyArgs>(args?: Prisma.SelectSubset<T, OrderItemIngredientDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends OrderItemIngredientUpdateManyArgs>(args: Prisma.SelectSubset<T, OrderItemIngredientUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends OrderItemIngredientUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, OrderItemIngredientUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends OrderItemIngredientUpsertArgs>(args: Prisma.SelectSubset<T, OrderItemIngredientUpsertArgs<ExtArgs>>): Prisma.Prisma__OrderItemIngredientClient<runtime.Types.Result.GetResult<Prisma.$OrderItemIngredientPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends OrderItemIngredientCountArgs>(args?: Prisma.Subset<T, OrderItemIngredientCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], OrderItemIngredientCountAggregateOutputType> : number>;
    aggregate<T extends OrderItemIngredientAggregateArgs>(args: Prisma.Subset<T, OrderItemIngredientAggregateArgs>): Prisma.PrismaPromise<GetOrderItemIngredientAggregateType<T>>;
    groupBy<T extends OrderItemIngredientGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: OrderItemIngredientGroupByArgs['orderBy'];
    } : {
        orderBy?: OrderItemIngredientGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, OrderItemIngredientGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderItemIngredientGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: OrderItemIngredientFieldRefs;
}
export interface Prisma__OrderItemIngredientClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    orderItem<T extends Prisma.OrderItemDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OrderItemDefaultArgs<ExtArgs>>): Prisma.Prisma__OrderItemClient<runtime.Types.Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    ingredient<T extends Prisma.IngredientDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.IngredientDefaultArgs<ExtArgs>>): Prisma.Prisma__IngredientClient<runtime.Types.Result.GetResult<Prisma.$IngredientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface OrderItemIngredientFieldRefs {
    readonly id: Prisma.FieldRef<"OrderItemIngredient", 'Int'>;
    readonly orderItemId: Prisma.FieldRef<"OrderItemIngredient", 'Int'>;
    readonly ingredientId: Prisma.FieldRef<"OrderItemIngredient", 'Int'>;
}
export type OrderItemIngredientFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemIngredientSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemIngredientOmit<ExtArgs> | null;
    include?: Prisma.OrderItemIngredientInclude<ExtArgs> | null;
    where: Prisma.OrderItemIngredientWhereUniqueInput;
};
export type OrderItemIngredientFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemIngredientSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemIngredientOmit<ExtArgs> | null;
    include?: Prisma.OrderItemIngredientInclude<ExtArgs> | null;
    where: Prisma.OrderItemIngredientWhereUniqueInput;
};
export type OrderItemIngredientFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type OrderItemIngredientFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type OrderItemIngredientFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type OrderItemIngredientCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemIngredientSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemIngredientOmit<ExtArgs> | null;
    include?: Prisma.OrderItemIngredientInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OrderItemIngredientCreateInput, Prisma.OrderItemIngredientUncheckedCreateInput>;
};
export type OrderItemIngredientCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.OrderItemIngredientCreateManyInput | Prisma.OrderItemIngredientCreateManyInput[];
    skipDuplicates?: boolean;
};
export type OrderItemIngredientCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemIngredientSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.OrderItemIngredientOmit<ExtArgs> | null;
    data: Prisma.OrderItemIngredientCreateManyInput | Prisma.OrderItemIngredientCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.OrderItemIngredientIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type OrderItemIngredientUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemIngredientSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemIngredientOmit<ExtArgs> | null;
    include?: Prisma.OrderItemIngredientInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OrderItemIngredientUpdateInput, Prisma.OrderItemIngredientUncheckedUpdateInput>;
    where: Prisma.OrderItemIngredientWhereUniqueInput;
};
export type OrderItemIngredientUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.OrderItemIngredientUpdateManyMutationInput, Prisma.OrderItemIngredientUncheckedUpdateManyInput>;
    where?: Prisma.OrderItemIngredientWhereInput;
    limit?: number;
};
export type OrderItemIngredientUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemIngredientSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.OrderItemIngredientOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OrderItemIngredientUpdateManyMutationInput, Prisma.OrderItemIngredientUncheckedUpdateManyInput>;
    where?: Prisma.OrderItemIngredientWhereInput;
    limit?: number;
    include?: Prisma.OrderItemIngredientIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type OrderItemIngredientUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemIngredientSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemIngredientOmit<ExtArgs> | null;
    include?: Prisma.OrderItemIngredientInclude<ExtArgs> | null;
    where: Prisma.OrderItemIngredientWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderItemIngredientCreateInput, Prisma.OrderItemIngredientUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.OrderItemIngredientUpdateInput, Prisma.OrderItemIngredientUncheckedUpdateInput>;
};
export type OrderItemIngredientDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemIngredientSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemIngredientOmit<ExtArgs> | null;
    include?: Prisma.OrderItemIngredientInclude<ExtArgs> | null;
    where: Prisma.OrderItemIngredientWhereUniqueInput;
};
export type OrderItemIngredientDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderItemIngredientWhereInput;
    limit?: number;
};
export type OrderItemIngredientDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemIngredientSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemIngredientOmit<ExtArgs> | null;
    include?: Prisma.OrderItemIngredientInclude<ExtArgs> | null;
};
