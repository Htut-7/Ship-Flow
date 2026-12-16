"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Shipment, { IShipement } from "@/database/shipment.model";
import validateBody from "../validateBody";
import getPendingPickUpSchema from "../schema/getPendingPickUpSchema";
import Rider from "@/database/rider.model";

export async function getPendingPickUp(params: {
  page: number;
  pageSize: number;
}): Promise<{
  success: boolean;
  data?: {
    shipment: IShipement[];
    isNext?: boolean;
  };
  message?: string;
  details?: object | null;
}> {
  await dbConnect();

  const session = await auth();

  const role = (session?.user as { role: string }).role;

  if (!session?.user?.email || role !== "Rider") {
    throw new Error("Unauthorized");
  }

  try {
    const validatedData = validateBody(params, getPendingPickUpSchema);
    const { page = 1, pageSize = 10 } = validatedData;

    const skip = (Number(page) - 1) * Number(pageSize);
    const limit = Number(pageSize);

    const rider = await Rider.findOne({
      userId: session.user.id,
    });

    if (!rider) {
      throw new Error("Rider profile not found");
    }

    const query = {
      riderId: rider._id,
      status: "pending_pickedup",
    };

    const totalShipment = await Shipment.countDocuments(query);
    const shipments = await Shipment.find(query).skip(skip).limit(limit);

    if (shipments.length === 0) {
      throw new Error("No pending pickup shipments found");
    }

    const isNext = totalShipment > skip + shipments.length;

    return {
      success: true,
      data: {
        shipment: JSON.parse(JSON.stringify(shipments)),
        isNext,
      },
    };
  } catch (e) {
    return {
      success: false,
      message:
        e instanceof Error
          ? e.message
          : "Something went wrong while fetching data",
    };
  }
}
