import { z } from "zod";

export const objectiveSchema = z.object({
  name: z.string(),
  target_amount: z.number(),
});