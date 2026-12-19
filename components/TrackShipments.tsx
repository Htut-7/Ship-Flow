"use client";

import { trackShipment } from '@/lib/action/trackShipment.action';
import React, { useState } from 'react'

 function TrackShipments() {

    const [track,setTrack]=useState("");

    const handleTrack=async()=>{
        const result=await trackShipment({
            trackingNumber: track,
        });

        if(!result.success){
            throw new Error(result.message || "Failed to track this shipment");
        }

       setTrack("");
       console.log(result);
    }
   

  return (
    <div>
        <div>
            <h2>Live Tracking</h2>

            <div>
                <input type='text' placeholder='Enter the tracking number to check the process...'
                    onChange={(e)=>setTrack(e.target.value)} value={track}
                />

                <button type='button' onClick={handleTrack}>
                    Track
                </button>
            </div>
        </div>
    </div>
  )
}

export default TrackShipments