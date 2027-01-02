"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Shipment, { IShipement } from "@/database/shipment.model";
import Rider from "@/database/rider.model";

export async function getDeliveredShipments(): Promise<{
  success: boolean;
  data?: {
    shipment: IShipement[];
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
    const rider = await Rider.findOne({
      userId: session.user.id,
      isActive: true,
    });

    if (!rider) {
      throw new Error("Rider not found");
    }

    const shipment = await Shipment.find({
      riderId: rider._id,
      status: "delivered",
    }).sort({ updatedAt: -1 });

    return {
      success: true,
      data: {
        shipment: JSON.parse(JSON.stringify(shipment)),
      },
    };
  } catch (e) {
    return {
      success: false,
      message:
        e instanceof Error
          ? e.message
          : "Something went wrong while fetching delivered shipments",
    };
  }
}
