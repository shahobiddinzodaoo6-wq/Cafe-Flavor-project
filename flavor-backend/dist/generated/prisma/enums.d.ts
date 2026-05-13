export declare const UserRole: {
    readonly ADMIN: "ADMIN";
    readonly CLIENT: "CLIENT";
};
export type UserRole = (typeof UserRole)[keyof typeof UserRole];
export declare const DeliveryType: {
    readonly DELIVERY: "DELIVERY";
    readonly PICKUP: "PICKUP";
};
export type DeliveryType = (typeof DeliveryType)[keyof typeof DeliveryType];
export declare const OrderStatus: {
    readonly PENDING: "PENDING";
    readonly PREPARING: "PREPARING";
    readonly READY: "READY";
    readonly DELIVERED: "DELIVERED";
};
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
