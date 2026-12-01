import z from "zod";

const getRidersSchema=z.object({
    page: z.number().positive(),
    pageSize: z.number().positive(),
    search: z.string(),
});

export default getRidersSchema;