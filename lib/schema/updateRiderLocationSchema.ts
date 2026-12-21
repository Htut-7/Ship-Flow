import z from "zod";

const updateRiderLocationSchema= z.object({
    latitude: z.number(),
    longitude: z.number(),
});

export default updateRiderLocationSchema;