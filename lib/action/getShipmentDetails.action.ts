"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Shipment, { IShipement } from "@/database/shipment.model";
import Rider from "@/database/rider.model";
import validateBody from "../validateBody";
import getShipmentDetailsSchema from "../schema/getShipmentDetailsSchema";

interface populatedRider {
  _id: string;
  vehicleType: string;
  vehicleNumber: string;
  userId: {
    name: string;
    phone?: string;
    image?: string;
  };
}

export async function getShipmentDetails(params: {
  shipmentId: string;
}): Promise<{
  success: boolean;
  data?: {
    shipment: IShipement;
    rider: populatedRider | null;
  };
  message?: string;
  details?: object | null;
}> {
  await dbConnect();

  const session = await auth();

  const role = (session?.user as { role: string }).role;

  if (!session?.user?.email || role !== "Customer") {
    throw new Error("Unauthorized");
  }

  try {
    const validatedData = validateBody(params, getShipmentDetailsSchema);
    const { shipmentId } = validatedData;

    const shipment = await Shipment.findOne({
      _id: shipmentId,
      customerId: session.user.id,
    });

    if (!shipment) {
      throw new Error("Shipment not found");
    }

    let rider = null;

    if (shipment.riderId) {
      rider = await Rider.findById(shipment.riderId).populate(
        "userId",
        "name phone image",
      );
    }

    return {
      success: true,
      data: {
        shipment: JSON.parse(JSON.stringify(shipment)),
        rider: rider ? JSON.parse(JSON.stringify(rider)) : null,
      },
    };
  } catch (e) {
    return {
      success: false,
      message:
        e instanceof Error
          ? e.message
          : "Something went wrong while fetching shipment details",
    };
  }
}
