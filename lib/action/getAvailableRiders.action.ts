import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Rider from "@/database/rider.model";

interface PopulateAvailable{
    _id: string;
    name: string;
}

export async function getAvailableRiders() : Promise<{
    success: boolean;
    data?: {
        riders: {
            _id: string;
            userId: PopulateAvailable;
        }[];
    };
    message?: string;
    details?: object | null;
}>{
    await dbConnect();

    const session=await auth();

    const role=(session?.user as & {role: string}).role;

    if(!session?.user?.email || role !=="Admin"){
        throw new Error("Unauthorized");
    }

    try{
        const rider=await Rider.find({
            availability: "available",
            isActive: true,
        }).populate("userId", "name email image");

        if(rider.length===0){
            throw new Error("There is no available riders right now");
        }

        return{
            success: true,
            data:{
                riders: JSON.parse(JSON.stringify(rider)),
            }
        }

    }catch(e){
        return {
            success: false,
            message: e instanceof Error ? e.message : "something went wrong while fetching available riders",
        }
    }
}