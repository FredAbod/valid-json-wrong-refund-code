// The tool we give the model. Written the way strict mode wants it:
// every field required, no extra fields allowed.
export const refundTool = {
  name: "issue_refund",
  description: "Refund part or all of a customer's order. Amount is in kobo.",
  parameters: {
    type: "object",
    properties: {
      order_id: { type: "string" },
      amount_kobo: { type: "integer" },
      reason: { type: "string", enum: ["damaged", "late", "wrong_item"] },
    },
    required: ["order_id", "amount_kobo", "reason"],
    additionalProperties: false,
  },
} as const;

export type RefundArgs = {
  order_id: string;
  amount_kobo: number;
  reason: "damaged" | "late" | "wrong_item";
};
