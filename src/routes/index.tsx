import { createFileRoute } from "@tanstack/solid-router";
import { createMemo, createSignal, Loading } from "solid-js";
import { Money } from "../start";

export const Route = createFileRoute("/")({ component: Page });

function Page() {
  const [count, setCount] = createSignal(0);
  // 1 when computed on the server, 2 if the client has to compute it again.
  const price = createMemo(async () => {
    await new Promise((r) => setTimeout(r, 10));
    return new Money(typeof window === "undefined" ? 1 : 2);
  });
  return (
    <main>
      <button onClick={() => setCount((c) => c + 1)}>clicked {count()}</button>
      <Loading fallback={<p>loading</p>}>
        <p>price: {price().amount}</p>
      </Loading>
    </main>
  );
}
