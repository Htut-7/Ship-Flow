import z from "zod";

const riderApplicationSchema=z.object({
    vehicleType: z.string(),
    vehicleNumber: z.string(),
    vehicleImage: z.file(),
});

export default riderApplicationSchema;