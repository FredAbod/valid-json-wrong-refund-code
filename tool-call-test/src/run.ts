import { Ajv } from "ajv";
import { refundTool, type RefundArgs } from "./schema.js";
import { calls } from "./fakeModel.js";
import { checkRefund } from "./guard.js";

const validate = new Ajv().compile<RefundArgs>(refundTool.parameters);
const customerId = "cus_ada"; // from the logged-in session, never from the model

for (const call of calls) {
  // Layer 1: is it even JSON?
  let args: unknown;
  try { args = JSON.parse(call.arguments); }
  catch { console.log(`${call.label.padEnd(22)} parse:FAIL`); continue; }

  // Layer 2: does it match the schema? (all that strict mode can promise)
  if (call.name !== refundTool.name || !validate(args)) {
    console.log(`${call.label.padEnd(22)} parse:ok   schema:FAIL`);
    continue;
  }

  // Layer 3: does it make sense for THIS customer and THIS order?
  const [decision, why] = checkRefund(args, customerId);
  console.log(`${call.label.padEnd(22)} parse:ok   schema:ok   rules:${decision} (${why})`);
}
