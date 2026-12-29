"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import CompleteDeliverySchema from "../schema/CompleteDeliverySchema";
import Rider from "@/database/rider.model";
import Shipment from "@/database/shipment.model";
import DeliveryProof from "@/database/deliveryProof.model";

export async function CompleteDelivery(params: {
    shipmentId: string;
    image: File | null;
    receivedBy: string;
    note: string
}) : Promise<{
    success: boolean;
    message?: string;
    details?: string;
}>{
    await dbConnect();

    const session=await auth();

    const role=(session?.user as & {role: string}).role;

    if(!session?.user?.email || role !== "Rider"){
        throw new Error("Unauthorized");
    }

    try{
        const validatedData=validateBody(params, CompleteDeliverySchema);
        const {shipmentId, image, receivedBy, note}=validatedData;

        const rider=await Rider.findOne({
            userId: session.user.id,
            isActive: true,
        });

        if(!rider){
            throw new Error("Rider not found");
        }

        const shipment=await Shipment.findOne({
            _id: shipmentId,
            riderId: rider._id,
        });

        if(!shipment){
            throw new Error("Shipment not found");
        }

        if(shipment.status !== "picked_up"){
            throw new Error("Shipment is not ready for delivery");
        }

        let photoUrl="";

        if(image && image.size > 0){
            if(!image.type.startsWith('image/')){
                throw new Error("Please upload valid image");
            }

            const cloudinaryData=new FormData();
            cloudinaryData.append("file",image);
            cloudinaryData.append("upload_preset",process.env.CLOUDINARY_UPLOAD_PRESET!);

            const response=await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`,
                {
                    method: "POST",
                    body: cloudinaryData,
                }
            );

            if(!response.ok){
                throw new Error("Image upload failed");
            }

            const uploadedImage=await response.json();

             photoUrl=uploadedImage.secure_url;
        }
       

        await DeliveryProof.create({
            shipmentId: shipment._id,
            photoUrl,
            receivedBy,
            notes: note,
            deliveredAt: new Date(),
        });

        shipment.status="delivered";
        await shipment.save();

        rider.availability="available";
        await rider.save();

        return{
            success: true,
            message: "Shipment successfully delivered",
        }
        

    }catch(e){
        console.log(e);
        return{
            success: false,
            message: e instanceof Error ? e.message : "Something went wrong while updating the shipment to delivered",
        }
    }

}