import z from "zod";

const getRiderApplicationSchema=z.object({
    page: z.number().positive(),
    pageSize: z.number().positive(),
});

export default getRiderApplicationSchema;