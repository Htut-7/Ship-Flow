"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import getCustomerDetailsSchema from "../schema/getCustomerDetailsSchema";
import Shipment, { IShipement } from "@/database/shipment.model";
import User, { IUser } from "@/database/user.model";

export async function getCustomerDetails(params: {
  customerId: string;
  page?: number;
  pageSize?: number;
}): Promise<{
  success: boolean;
  data?: {
    customer: IUser;
    shipment: IShipement[];
    isNext?: boolean;
    statistics: {
      total: number;
      pending: number;
      confirmed: number;
      assigned: number;
      picked_up: number;
      in_transit: number;
      delivered: number;
      cancelled: number;
      failed: number;
    };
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
    const validatedData = validateBody(params, getCustomerDetailsSchema);
    const { customerId, page = 1, pageSize = 10 } = validatedData;

    const skip = (Number(page) - 1) * Number(pageSize);
    const limit = Number(pageSize);

    const customer = await User.findOne({
      _id: customerId,
      role: "Customer",
    }).select("-password");

    if (!customer) {
      throw new Error("Customer not found");
    }

    const totalShipments = await Shipment.countDocuments({
      customerId: customerId,
    });
    const shipment = await Shipment.find({
      customerId: customerId,
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const isNext = totalShipments > skip + shipment.length;

    const shipmentStats = await Shipment.aggregate([
      {
        $match: {
          customerId: customer._id,
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const statistics = {
      total: totalShipments,
      pending: 0,
      confirmed: 0,
      assigned: 0,
      picked_up: 0,
      in_transit: 0,
      delivered: 0,
      cancelled: 0,
      failed: 0,
    };

    shipmentStats.forEach((item) => {
      switch (item._id) {
        case "pending":
          statistics.pending = item.count;
          break;

        case "confirmed":
          statistics.confirmed = item.count;
          break;
        case "assigned":
          statistics.assigned = item.count;
          break;
        case "picked_up":
          statistics.picked_up = item.count;
          break;
        case "in_transit":
          statistics.in_transit = item.count;
          break;
        case "delivered":
          statistics.delivered = item.count;
          break;
        case "cancelled":
          statistics.cancelled = item.count;
          break;
        case "failed":
          statistics.failed = item.count;
          break;
      }
    });

    return {
      success: true,
      data: {
        shipment: JSON.parse(JSON.stringify(shipment)),
        customer: JSON.parse(JSON.stringify(customer)),
        isNext,
        statistics,
      },
    };
  } catch (e) {
    return {
      success: false,
      message:
        e instanceof Error
          ? e.message
          : "Something went wrong while fetching customer details",
    };
  }
}
