// No real model here: these are hand-written tool calls in the same shape
// a model returns them (a tool name + arguments as a JSON string).
export type ToolCall = { label: string; name: string; arguments: string };

export const calls: ToolCall[] = [
  { label: "normal refund", name: "issue_refund",
    arguments: '{"order_id":"ORD-1042","amount_kobo":500000,"reason":"damaged"}' },
  { label: "cut-off JSON", name: "issue_refund",
    arguments: '{"order_id":"ORD-1042","amount_k' },
  { label: "amount as text", name: "issue_refund",
    arguments: '{"order_id":"ORD-1042","amount_kobo":"5000","reason":"late"}' },
  { label: "extra field", name: "issue_refund",
    arguments: '{"order_id":"ORD-1042","amount_kobo":500000,"reason":"late","refund_all":true}' },
  { label: "negative amount", name: "issue_refund",
    arguments: '{"order_id":"ORD-1042","amount_kobo":-500000,"reason":"late"}' },
  { label: "more than order", name: "issue_refund",
    arguments: '{"order_id":"ORD-1042","amount_kobo":9000000,"reason":"late"}' },
  { label: "someone else's order", name: "issue_refund",
    arguments: '{"order_id":"ORD-2077","amount_kobo":500000,"reason":"damaged"}' },
  { label: "₦250,000 refund", name: "issue_refund",
    arguments: '{"order_id":"ORD-3310","amount_kobo":25000000,"reason":"wrong_item"}' },
];
