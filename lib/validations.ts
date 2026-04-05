import { z } from "zod";

export const menuItemSchema = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(240).optional().default(""),
  priceInPaise: z.number().int().positive(),
  category: z.enum(["starter", "main", "dessert", "drink"])
});

export type MenuItemInput = z.infer<typeof menuItemSchema>;
