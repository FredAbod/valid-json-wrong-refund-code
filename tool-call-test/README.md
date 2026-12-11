# Valid JSON, wrong refund

Eight hand-written AI tool calls (no real model, no API key) go through three checks:

1. `JSON.parse` — is it even JSON?
2. JSON Schema with Ajv — the most that "strict mode" can promise
3. Business rules in code — does it make sense for this customer and this order?

## Run it

```bash
npm install
npm run build   # tsc (strict mode is on in tsconfig.json)
npm start
```

Files:

- `src/schema.ts` – the `issue_refund` tool definition
- `src/fakeModel.ts` – the 8 mocked tool calls
- `src/guard.ts` – business rules + a pretend orders table
- `src/run.ts` – runs every call through the 3 checks

Needs Node.js 20+.
