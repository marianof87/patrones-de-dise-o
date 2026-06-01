import { Order } from "../order";
import { ShippingMethod } from "./shipping-method";

export class StandardShipping implements ShippingMethod {
    readonly name = "standard";

    calculateCost(order: Order): number {
        return 10;
    }
}
