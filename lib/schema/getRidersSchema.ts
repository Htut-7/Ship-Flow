import z from "zod";

const getRidersSchema=z.object({
    page: z.number().optional(),
    pageSize: z.number().optional(),
    search: z.string(),
});

export default getRidersSchema;