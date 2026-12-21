"use client";

import { checkActiveShipments } from "@/lib/action/checkActiveShipments.action";
import { updateRiderLocation } from "@/lib/action/updateRiderLocation.action";
import React from "react";
import { useEffect } from "react";

function ShareLocation() {
  useEffect(() => {

    let watchId: number | null=null;


    const startTracking=async()=>{
        const result=await checkActiveShipments();

        if(!result.success){
            console.log(result.message);
            return;
        }

        if(!result.hasActiveShipment){
            console.log('No active shipment. Location tracking is off');
            return;
        }

        if(!navigator.geolocation){
            console.log("Location is not supported");
            return;
        }

        watchId=navigator.geolocation.watchPosition(async(position)=>{
            const locationResult=await updateRiderLocation({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
            });

            if(!locationResult.success){
                console.log(result.message || "Failed to update rider's location");
                return;
            }
            console.log(locationResult.message);
        })


    }
    startTracking();

    return()=>{
        if(watchId !== null){
            navigator.geolocation.clearWatch(watchId);
        }
    }
  }, []);

  return <></>;
}

export default ShareLocation;
