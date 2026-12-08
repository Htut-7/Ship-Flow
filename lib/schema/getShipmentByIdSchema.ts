import z from "zod";

const getShipmentByIdSchema=z.object({
    shipmentId: z.string(),
});

export default getShipmentByIdSchema;