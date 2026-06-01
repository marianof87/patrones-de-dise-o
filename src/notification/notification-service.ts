import { Order } from "../order";

export interface NotificationService {
    sendNotification(order: Order, message: string): void;
}

export class EmailNotificationService implements NotificationService {
    sendNotification(order: Order, message: string): void {
        console.log(`Email enviado: ${message}`);
    }
}
