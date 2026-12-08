import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Shipment, { IShipement } from "@/database/shipment.model";
import validateBody from "../validateBody";
import getShipmentByIdSchema from "../schema/getShipmentByIdSchema";

export async function getShipmentById(params: {
    shipmentId: string;
}) : Promise<{
    success: boolean;
    data?: {
        shipment: IShipement;
    };
    message?: string;
    details?: object | null;
}>{
    await dbConnect();

    const session=await auth();

    const role=(session?.user as & {role: string}).role;

    if(!session?.user?.email || role !== "Admin"){
        throw new Error("Unauthorized");
    }

    try{
        const validatedData=validateBody(params,getShipmentByIdSchema);
        const {shipmentId}=validatedData;

        const shipment=await Shipment.findById(shipmentId);

        if(!shipment){
            throw new Error("Shipment not found");
        }

        return{
            success: true,
            data: {
                shipment: JSON.parse(JSON.stringify(shipment)),
            }
        }

    }catch(e){
        console.error("Get Shipment By ID Error:", e);

        return{
            success: false,
            message: e instanceof Error ? e.message : "something went wrong while fetching shipment with id",
        }
    }
}