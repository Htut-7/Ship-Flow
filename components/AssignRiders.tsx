import { getShipmentById } from '@/lib/action/getShipmentById.action';
import React from 'react'

async function AssignRiders({params} : {params: Promise<{shipmentId: string}>}) {

    const { shipmentId }=await params;

    const result=await getShipmentById({
        shipmentId: shipmentId,
    });

    if(!result.success){
        throw new Error(result.message || "Failed to fetch the shipment by its id");
    }

    const shipment=result.data?.shipment;

  return (
    <div>
        <h2>Assign Riders</h2>
        
        <div>
            <h2>Receiver Information</h2>
            <h3>{shipment?.receiver.name}</h3>
            <p>{shipment?.receiver.phone}</p>
            <span>{shipment?.receiver.address.addressLine1}</span>
            <p>{shipment?.deliveryFee} MMK</p>
        </div>
    </div>
  )
}

export default AssignRiders