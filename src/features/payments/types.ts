export interface PaymentAction {
  type: string;
  descriptor: string;
  value: string;
}

export interface Payment {
  paymentId: string;
  orderId: string;
  amount: number;
  status: string;
  paymentRequestId: string | null;
  paymentUrl: string | null;
  transactionId: string | null;
  idempotencyKey: string;
  actions: PaymentAction[];
}
