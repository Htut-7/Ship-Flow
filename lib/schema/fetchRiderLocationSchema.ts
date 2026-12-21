import z from "zod";

const fetchRiderLocationSchema=z.object({
    shipmentId: z.string(),
});

export default fetchRiderLocationSchema;