"use client";

import React from 'react'
import { useEffect } from 'react';

function ShareLocation() {

    useEffect(()=>{
        if(!navigator.geolocation){
            console.log("Location is not supported");
            return;
        }

        const watchId=navigator.geolocation.watchPosition((position)=>{
            console.log("Latitude",position.coords.latitude);
            console.log("Longitude",position.coords.longitude);
        });

        console.log('Watch Position',watchId);

        return()=>{
            navigator.geolocation.clearWatch(watchId);
        }

    },[]);

  return (
    <></>
  )
}

export default ShareLocation;