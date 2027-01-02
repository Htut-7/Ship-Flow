"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Shipment, { IShipement } from "@/database/shipment.model";

export async function getAdminDeliveredShipments(): Promise<{
  success: boolean;
  data?: {
    shipments: IShipement[];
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
    const shipments = await Shipment.find({
      status: "delivered",
    }).sort({createdAt: -1});

    return {
      success: true,
      data: {
        shipments: JSON.parse(JSON.stringify(shipments)),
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
