import { Order } from "../order";

export interface ShippingMethod {
    readonly name: string;
    calculateCost(order: Order): number;
}
