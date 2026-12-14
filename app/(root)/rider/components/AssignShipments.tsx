import { AssignShipment } from "@/lib/action/AssignShipments.action";
import React from "react";

async function AssignShipments() {
  const result = await AssignShipment({
    page: 1,
    pageSize: 10,
  });

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch assign shipments data");
  }

  const assign = result.data?.shipments || [];

  return (
    <div>
      <div>
        <h2>Assign Shipments</h2>

        <div>
          {assign.map((item) => (
            <div key={item._id.toString()}>
              <div>
                <h1>Sender Information</h1>
                <h2>{item.sender.name}</h2>
                <p>{item.sender.phone}</p>
                <div>
                  <h2>Address</h2>
                  <h3>{item.sender.address.addressLine1}</h3>
                  <p>{item.sender.address.township}</p>
                  <p>{item.sender.address.district}</p>
                  <p>{item.sender.address.region}</p>
                </div>
              </div>

              <div>
                <h1>Receiver Information</h1>
                <h2>{item.receiver.name}</h2>
                <p>{item.receiver.phone}</p>
                <div>
                  <h2>Address</h2>
                  <h3>{item.receiver.address.addressLine1}</h3>
                  <p>{item.receiver.address.township}</p>
                  <p>{item.receiver.address.district}</p>
                  <p>{item.receiver.address.region}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AssignShipments;
