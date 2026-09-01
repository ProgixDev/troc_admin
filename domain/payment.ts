export type PaymentStatus = "pending" | "paid" | "refunded" | "failed";

export interface AdminPayment {
  id: string;
  user: string;
  email: string;
  planLabel: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: string;
  reference: string;
  createdAt: string;
  paidAt: string;
}
