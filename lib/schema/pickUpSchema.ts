import z from "zod";

const pickUpSchema=z.object({
    shipmentId: z.string(),
});

export default pickUpSchema;