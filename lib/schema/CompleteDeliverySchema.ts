import z from "zod";

const CompleteDeliverySchema=z.object({
    shipmentId: z.string(),
    image: z.file().nullable(),
    receivedBy: z.string(),
    note: z.string(),
});

export default CompleteDeliverySchema;