import React from "react";
import { RiderShipmentHistory } from "@/lib/action/fetchRiderShipmentHistory.action";
import ViewDetails from "./ViewDetails";
import CategoryBtn from "./CategoryBtn";

async function History() {
  const result = await RiderShipmentHistory();

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch shipment history");
  }

  const shipment = result.data?.shipment || [];

  const allCount = shipment.length;

  const activeShipments = shipment.filter((item) =>
    ["assigned", "pending_pickedup", "picked_up"].includes(item.status),
  );

  const delivered = shipment.filter((item) => item.status === "delivered");

  return (
    <div>
      <div>
        <h2>My Shipments</h2>
        <p>Managed your assigned deliveries</p>

        <div>
          <div>
            <h2>{allCount}</h2>
            <p>All</p>
          </div>

          <div>
            <h2>{activeShipments.length}</h2>
            <p>Active</p>
          </div>

          <div>
            <h2>{delivered.length}</h2>
            <p>Delivered</p>
          </div>
        </div>

        <div>
            <CategoryBtn/>
        </div>

        <div>
          {shipment.length === 0 ? (
            <p>No Shipments yet.</p>
          ) : (
            <div>
              {shipment.map((item) => (
                <div key={item._id.toString()}>
                  <div>
                    <p>{item.trackingNumber}</p>
                    <p>{item.status}</p>
                  </div>

                  <div>
                    <h2>Sender Information</h2>
                    <p>{item.sender.name}</p>
                    <p>{item.sender.address.addressLine1} </p>
                    <p>{item.sender.address.district}</p>
                    <p>{item.sender.address.township}</p>
                    <p>{item.sender.address.region}</p>
                  </div>

                  <div>
                    <h2>Receiver Information</h2>
                    <p>{item.receiver.name}</p>
                    <p>{item.receiver.address.addressLine1} </p>
                    <p>{item.receiver.address.district}</p>
                    <p>{item.receiver.address.township}</p>
                    <p>{item.receiver.address.region}</p>
                  </div>

                  <div>
                    <h2>Parcel Information</h2>
                    <p>{item.weight}</p>
                    <p>{item.parcelDescription}</p>
                  </div>

                  <div>
                    <h2>Payment Information</h2>
                    <p>{item.deliveryFee}</p>
                    <p>{item.paymentMethod}</p>
                    <p>{item.paymentPayer}</p>
                    <p>{item.paymentStatus}</p>
                  </div>
                </div>
              ))}

              <div>
                <ViewDetails />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default History;
