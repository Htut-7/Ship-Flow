import z from "zod";

const AssignShipmentSchema=z.object({
    page: z.number().positive(),
    pageSize: z.number().positive(),
});

export default AssignShipmentSchema;