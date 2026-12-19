"use client";

import { IShipement } from "@/database/shipment.model";
import { trackShipment } from "@/lib/action/trackShipment.action";
import React, { useState } from "react";

function TrackShipments() {
  const [track, setTrack] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [shipment, setShipment] = useState<IShipement | null>(null);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleTrack = async () => {
    const result = await trackShipment({
      trackingNumber: track,
    });

    if (!result.success) {
      setIsSuccess(false);
      setError(result.message || "Failed to track this shipment");
      setShipment(null);
      return;
    }
    setError("");
    setTrack("");
    setShipment(result.data?.shipment ?? null);
    setHasSearched(true);
    setIsSuccess(true);
  };

  return (
    <div>
      <div>
        <h2>Live Tracking</h2>

        <div>
          <input
            type="text"
            placeholder="Enter the tracking number to check the process..."
            onChange={(e) => setTrack(e.target.value)}
            value={track}
          />

          <button type="button" onClick={handleTrack}>
            Track
          </button>
        </div>

        <div>
          {hasSearched && isSuccess && shipment && (
            <div>
              <p>{shipment.trackingNumber}</p>
              <p>{shipment.status}</p>
            </div>
          )}

          {hasSearched && !isSuccess && (
            <div>
              <p>{error || "No shipment found."}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TrackShipments;
