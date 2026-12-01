"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import getRidersSchema from "../schema/getRidersSchema";
import Rider, { IRider } from "@/database/rider.model";

export async function getRiders(params: {
    page: number;
    pageSize: number;
    search: string;
}) : Promise<{
    success: boolean;
    data?: {
        rider: IRider[];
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
        const validatedData=validateBody(params, getRidersSchema);
        const {page=1, pageSize=10, search}=validatedData;

        const skip=(Number(page)-1) * Number(pageSize);
        const limit=Number(pageSize);

        const query={
            role: "Rider",
            $or: [
                {name: {$regex: search, $options: "i"}},
                {email: {$regex: search, $options: "i"}},
            ]
        };

        const totalRiders=await Rider.countDocuments(query);
        const rider=await Rider.find({
            query
        }).select("-password")
        .skip(skip)
        .limit(limit);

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
            message: e instanceof Error ? e.message : "something went wrong while fetching riders data",
        }
    }
}       