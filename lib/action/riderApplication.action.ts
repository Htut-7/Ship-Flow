"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import riderApplicationSchema from "../schema/riderApplicationSchema";
import RiderApplication from "@/database/riderApplication.model";

export async function riderApplication(params: {
  vehicleType: string;
  vehicleNumber: string;
  vehicleImage: File | null;
}): Promise<{
  success: boolean;
  message?: string;
  details?: object | null;
}> {
  await dbConnect();

  const session = await auth();

  const userId = session?.user?.id;

  const role = (session?.user as { role: string }).role;

  if (!session?.user?.email || role !== "Customer") {
    throw new Error("Unauthorized");
  }

  try {
    const validatedData = validateBody(params, riderApplicationSchema);
    const { vehicleType, vehicleNumber, vehicleImage } = validatedData;

    const existingApplication = await RiderApplication.findOne({
      userId,
      status: "pending",
    });

    if (existingApplication) {
      return {
        success: false,
        message: "You already have pending application",
      };
    }

    let vehicleImageUrl="";

    if (vehicleImage && vehicleImage.size > 0) {
      if (!vehicleImage.type.startsWith("image/")) {
        throw new Error("Please upload valid image");
      }

      const cloudinaryData = new FormData();

      cloudinaryData.append("file", vehicleImage);
      cloudinaryData.append(
        "upload_preset",
        process.env.CLOUDINARY_UPLOAD_PRESET!,
      );

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: cloudinaryData,
        },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch the image");
      }

      const uploadedImage = await response.json();
       vehicleImageUrl = uploadedImage.secure_url;
    }

    await RiderApplication.create({
      userId,
      vehicleType,
      vehicleNumber,
      vehicleImage: vehicleImageUrl,
    });

    return {
      success: true,
      message: "Application submitted successfully",
    };
  } catch (e) {
    return {
      success: false,
      message:
        e instanceof Error
          ? e.message
          : "something went wrong while submitting the application",
    };
  }
}
