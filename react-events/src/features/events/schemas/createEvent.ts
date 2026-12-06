import { z } from "zod";

export const createEventSchema = z.object({
  title: z
    .string()
    .min(2, "Minstens twee karakters")
    .max(100, "Maximaal 100 karakters"),
  capacity: z.coerce.number<string>().int().positive("Moet groter dan 0 zijn"),
  location: z.enum(["gent", "brussel"]),
  languages: z.array(z.enum(["nl", "fr", "en"])).min(1),
  facilities: z.array(z.enum(["wifi", "parking", "catering"])),
});

export type CreateEventInputType = z.input<typeof createEventSchema>;
export type CreateEventType = z.infer<typeof createEventSchema>;
