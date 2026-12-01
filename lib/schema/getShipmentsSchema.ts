import z from "zod";

const getShipmentsSchema=z.object({
    page: z.number().positive(),
    pageSize: z.number().positive(),
    status: z.enum(["confirmed","cancelled"]),
});

export default getShipmentsSchema;