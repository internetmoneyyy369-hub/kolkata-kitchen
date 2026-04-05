import { describe, expect, it } from "vitest";
import { menuItemSchema } from "../lib/validations";

describe("menuItemSchema", () => {
  it("accepts valid payload", () => {
    const result = menuItemSchema.safeParse({
      name: "Kosha Mangsho",
      description: "Slow-cooked mutton curry",
      priceInPaise: 42900,
      category: "main"
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid payload", () => {
    const result = menuItemSchema.safeParse({
      name: "A",
      priceInPaise: -1,
      category: "invalid"
    });

    expect(result.success).toBe(false);
  });
});
