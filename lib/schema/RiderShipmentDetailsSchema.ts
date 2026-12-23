import z from "zod";

const RiderShipmentDetailsSchema=z.object({
    shipmentId: z.string(),
});

export default RiderShipmentDetailsSchema;