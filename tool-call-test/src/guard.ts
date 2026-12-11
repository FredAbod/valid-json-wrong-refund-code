import type { RefundArgs } from "./schema.js";

// Pretend database: what each order was paid, and who owns it (kobo).
const orders: Record<string, { customerId: string; paidKobo: number }> = {
  "ORD-1042": { customerId: "cus_ada", paidKobo: 1_500_000 },
  "ORD-2077": { customerId: "cus_tunde", paidKobo: 800_000 },
  "ORD-3310": { customerId: "cus_ada", paidKobo: 40_000_000 },
};
const HUMAN_APPROVAL_OVER = 20_000_000; // ₦200,000

export type Decision = "RUN" | "HOLD" | "REJECT";

// Business rules: things the schema cannot know.
export function checkRefund(args: RefundArgs, customerId: string): [Decision, string] {
  const order = orders[args.order_id];
  if (!order || order.customerId !== customerId) return ["REJECT", "not your order"];
  if (args.amount_kobo <= 0) return ["REJECT", "amount must be positive"];
  if (args.amount_kobo > order.paidKobo) return ["REJECT", "more than was paid"];
  if (args.amount_kobo > HUMAN_APPROVAL_OVER) return ["HOLD", "needs a human"];
  return ["RUN", "ok"];
}
