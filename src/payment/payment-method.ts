export interface PaymentMethod {
    readonly name: string;
    processPayment(amount: number): void;
}
