import { describe, expect, it } from "vitest";
import { changeQuantity, buildReceipt, getTotal, parseCart } from "@/lib/cart";

describe("Pizzeria order rules", () => {
  it("keeps jalapeno variants separate", () => {
    const cart = changeQuantity([], "pepperoni", false, 1);
    expect(changeQuantity(cart, "pepperoni", true, 1)).toEqual([
      { productId: "pepperoni", jalapeno: false, quantity: 1 },
      { productId: "pepperoni", jalapeno: true, quantity: 1 },
    ]);
  });
  it("removes an item at zero", () => {
    expect(
      changeQuantity(
        [{ productId: "pepperoni", jalapeno: false, quantity: 1 }],
        "pepperoni",
        false,
        -1,
      ),
    ).toEqual([]);
  });
  it("does not invent a total when prices are unknown", () => {
    expect(getTotal([{ productId: "pepperoni", jalapeno: false, quantity: 2 }])).toBeNull();
  });
  it("includes options and customer details in the messenger receipt", () => {
    const receipt = buildReceipt(
      "БП-1042",
      [{ productId: "pepperoni", jalapeno: true, quantity: 2 }],
      {
        name: "Алия",
        phone: "+79273317675",
        delivery: "delivery",
        address: "Ахметова, 10",
        timing: "18:30",
        comment: "Без лука",
      },
    );
    expect(receipt).toContain("Пицца Пепперони + Халапеньо × 2");
    expect(receipt).toContain("Ахметова, 10");
    expect(receipt).toContain("18:30");
    expect(receipt).toContain("Алия");
    expect(receipt).toContain("Без лука");
  });
  it("rejects invalid stored cart entries", () => {
    expect(
      parseCart([
        { productId: "unknown", jalapeno: false, quantity: 1 },
        { productId: "pepperoni", jalapeno: false, quantity: -1 },
      ]),
    ).toEqual([]);
  });
});
