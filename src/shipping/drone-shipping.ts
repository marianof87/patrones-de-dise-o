import { Order } from "../order";
import { ShippingMethod } from "./shipping-method";

export class DroneShipping implements ShippingMethod {
    readonly name = "drones";

    calculateCost(order: Order): number {
        return 50;
    }
}
