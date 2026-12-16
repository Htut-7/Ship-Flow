import z from "zod";

const getPendingPickUpSchema=z.object({
    page: z.number().positive(),
    pageSize: z.number().positive(),
});

export default getPendingPickUpSchema;