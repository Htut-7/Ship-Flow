import { fetchRiderLocation } from '@/lib/action/fetchRiderLocation.action'
import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic';

 function LiveLocation({shipmentId}:{shipmentId: string}) {

    const LocationMap = dynamic(
        () => import("./LocationMap"),
        { ssr: false }
      );

    const [location,setLocation]=useState<{
        longitude: number | null;
        latitude: number | null;
        updatedAt: string | null;
    } | null>(null);

    useEffect(()=>{
        const getLocation=async()=>{
            const result=await fetchRiderLocation({
                shipmentId,
            });

            if(!result.success){
                console.log(result.message || "Failed to track the rider location");
                return;
            }

            if(result.data){
                setLocation(result.data);
            }
        }
        getLocation();
    },[shipmentId])

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5">
      
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Live Delivery Tracking
              </h2>
              <p className="text-sm text-slate-500">
                Track your rider&apos;s current location
              </p>
            </div>
      
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              Location received
            </span>
          </div>
      
          {location && location.latitude !== null && location.longitude !== null ? (
            <>
              <LocationMap
                latitude={location.latitude}
                longitude={location.longitude}
              />
      
              <div className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-slate-800">
                    Rider&apos;s current location
                  </p>
                  <p className="text-xs text-slate-500">
                    {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-xl bg-slate-50 p-8 text-center">
              <p className="font-medium text-slate-700">
                Waiting for rider location
              </p>
              <p className="mt-1 text-sm text-slate-500">
                The rider&apos;s GPS location is not available yet.
              </p>
            </div>
          )}
      
        </div>
      );
}

export default LiveLocation