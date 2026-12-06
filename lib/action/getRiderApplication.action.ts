"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import RiderApplication, {
  IRiderApplication,
} from "@/database/riderApplication.model";
import validateBody from "../validateBody";
import getRiderApplicationSchema from "../schema/getRiderApplicationSchema";
import { QueryFilter } from "mongoose";

interface populateUser{
  _id: string;
  name: string;
  email: string;
  image?: string;
}

export async function getRiderApplication(params: {
  page: number;
  pageSize: number;
}): Promise<{
  success: boolean;
  data?: {
    application: {
      _id: string;
      userId: populateUser;
      vehicleType: string;
      vehicleNumber: string;
      vehicleImage: string;
      status: "pending" | "approved" | "rejected"
    }[];
    isNext?: boolean;
  };
  message?: string;
  details?: object | null;
}> {
  await dbConnect();

  const session = await auth();

  const role = (session?.user as { role: string }).role;

  if (!session?.user?.email || role !== "Admin") {
    throw new Error("Unauthorized");
  }

  try {
    const validatedData = validateBody(params, getRiderApplicationSchema);
    const { page = 1, pageSize = 10 } = validatedData;

    const skip = (Number(page) - 1) * Number(pageSize);
    const limit = Number(pageSize);

    const query: QueryFilter<IRiderApplication> = { status: "pending" };

    const totalApplications = await RiderApplication.countDocuments(query);

    const application = await RiderApplication.find(query)
      .populate("userId", "name email image")
      .skip(skip)
      .limit(limit);

    const isNext = totalApplications > skip + application.length;

    return {
      success: true,
      data: {
        application: JSON.parse(JSON.stringify(application)),
        isNext,
      },
    };
  } catch (e) {
    return {
      success: false,
      message:
        e instanceof Error
          ? e.message
          : "something went wrong while fetching rider application data",
    };
  }
}
