import { Order } from "../order";
import { ShippingMethod } from "./shipping-method";

export class ExpressShipping implements ShippingMethod {
    readonly name = "express";

    calculateCost(order: Order): number {
        return 25;
    }
}
