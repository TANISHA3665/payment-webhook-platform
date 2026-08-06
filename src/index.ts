import { createOrderHandler } from "./container/index.js";

export const handler = createOrderHandler.handle.bind(createOrderHandler);

async function main() {
  const response = await handler({
    body: JSON.stringify({
      amount: 999,
      currency: "INR",
    }),
  } as any);

  console.log(response);
}

main();
