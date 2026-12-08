import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Rider from "@/database/rider.model";
import validateBody from "../validateBody";
import getRidersSchema from "../schema/getRidersSchema";
import User from "@/database/user.model";

interface populatedRider{
    _id: string;
    name: string;
    email: string;
    image?: string;
}

export async function getRiders(params: {
    page: number;
    pageSize: number;
    search: string;
}) : Promise<{
    success: boolean;
    data?: {
        rider: {
            _id: string;
            userId: populatedRider;
            vehicleType: string;
            vehicleNumber: string;
            availability: string;
        }[];
        isNext?: boolean;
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
        const validatedData=validateBody(params,getRidersSchema);
        const {page=1, pageSize=10, search}=validatedData;

        const skip=(Number(page)-1) * Number(pageSize);
        const limit=Number(pageSize);

        let userIds;

        if(search){
            const user=await User.find({
                $or:[
                    {name: {$regex: search, $options: "i"}},
                    {email: {$regex: search, $options: "i"}},
                ]
            }).select("_id");

            userIds=user.map((users)=>users._id);
        }

        const query=search ? {userId: {$in: userIds}} : {};

        const totalRiders=await Rider.countDocuments(query);
        const rider=await Rider.find(query)
                    .populate("userId", "name email image")
                    .skip(skip)
                    .limit(limit)

        const isNext=totalRiders > skip + rider.length;

        return{
            success: true,
            data: {
                rider: JSON.parse(JSON.stringify(rider)),
                isNext,
            }
        }

       

    }catch(e){
        return{
            success: false,
            message: e instanceof Error ? e.message : "Something went wrong while fetching riders data",
        }
    }
}