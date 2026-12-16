import z from "zod";

const updateAssignSchema=z.object({
    shipmentId: z.string(),
    response: z.enum(['accept','reject']),
});

export default updateAssignSchema;