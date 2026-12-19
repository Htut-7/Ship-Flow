import z from "zod";

const trackShipmentSchema=z.object({
    trackingNumber: z.string(),
});

export default trackShipmentSchema;