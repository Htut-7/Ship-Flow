import z from "zod";

const riderApplicationSchema=z.object({
    vehicleType: z.string(),
    vechicleNumber: z.string(),
    vehicleImage: z.file().nullable(),
});

export default riderApplicationSchema;