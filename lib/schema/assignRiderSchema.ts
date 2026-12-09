import z from "zod";

const assignRidersSchema=z.object({
    shipmentId: z.string(),
    riderId: z.string(),
});

export default assignRidersSchema;