import { z } from "zod";

export const createUrlSchema = z.object({
  url: z.string().url("Debe ser una URL válida"),
});
console.log("valido la url");

export type CreateUrlInput = z.infer<typeof createUrlSchema>;
