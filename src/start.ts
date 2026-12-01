import { createSerializationAdapter } from "@tanstack/solid-router";
import { createStart } from "@tanstack/solid-start";

export class Money {
  constructor(public amount: number) {}
}

const moneyAdapter = createSerializationAdapter({
  key: "money",
  test: (value): value is Money => value instanceof Money,
  toSerializable: (money) => money.amount,
  fromSerializable: (amount: number) => new Money(amount),
});

export const startInstance = createStart(() => ({
  serializationAdapters: [moneyAdapter],
}));
