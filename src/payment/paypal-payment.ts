import { PaymentMethod } from "./payment-method";

export class PayPalPayment implements PaymentMethod {
    readonly name = "PayPal";

    processPayment(amount: number): void {
        console.log(`Procesando pago de $${amount} vía PayPal...`);
    }
}
