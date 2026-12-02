import z from "zod";

const fetchShipmentSchema = z.object({
  page: z.number().positive(),
  pageSize: z.number().positive(),
  status: z.enum([
    "all",
    "pending",
    "confirmed",
    "assigned",
    "picked_up",
    "in_transit",
    "delivered",
    "cancelled",
    "failed",
  ]),
});

export default fetchShipmentSchema;
