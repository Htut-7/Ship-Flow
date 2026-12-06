import z from "zod";

const updateApplicationSchema=z.object({
    applicationId: z.string(),
    status: z.string(),
});

export default updateApplicationSchema;