import z from "zod";

const getShipmentDetailsSchema=z.object({
    shipmentId: z.string(),
});

export default getShipmentDetailsSchema;