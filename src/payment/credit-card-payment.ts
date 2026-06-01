import { PaymentMethod } from "./payment-method";

export class CreditCardPayment implements PaymentMethod {
    readonly name = "Tarjeta de Crédito";

    processPayment(amount: number): void {
        console.log(`Cargando $${amount} a la tarjeta de crédito...`);
    }
}
