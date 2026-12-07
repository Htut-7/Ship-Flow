"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import updateApplicationSchema from "../schema/updateApplicationSchema";
import RiderApplication from "@/database/riderApplication.model";
import User from "@/database/user.model";
import Rider from "@/database/rider.model";

export async function updateApplication(params: {
  applicationId: string;
  status: string;
}): Promise<{
  success: boolean;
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
    const validatedData = validateBody(params, updateApplicationSchema);
    const { applicationId, status } = validatedData;

    const application = await RiderApplication.findOne({
      _id: applicationId,
      status: "pending",
    });

    if (!application) {
      throw new Error("Application not found. Application no longer pending");
    }

    if (status === "approved") {
      const existingRider = await Rider.findOne({
        userId: application.userId,
      });

      if (existingRider) {
        throw new Error("This user is already rider");
      }

      const user = await User.findOneAndUpdate(
        {
          _id: application.userId,
          role: "Customer",
        },
        {
          role: "Rider",
        },
        {
          returnDocument: "after",
        },
      );

      if (!user) {
        throw new Error("Customer is not found or is no longer customer");
      }

      await Rider.create({
        userId: application.userId,
        vehicleType: application.vehicleType,
        vehicleNumber: application.vehicleNumber,
      });
    }

    application.status = status;
    await application.save();

    return {
      success: true,
      message:
        application.status === "approved"
          ? "Application approved"
          : "Application rejected",
    };
  } catch (e) {
    return {
      success: false,
      message:
        e instanceof Error
          ? e.message
          : "something went wrong while updating application",
    };
  }
}
