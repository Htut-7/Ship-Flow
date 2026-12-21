"use client";

import { IShipement } from "@/database/shipment.model";
import { trackShipment } from "@/lib/action/trackShipment.action";
import React, { useState } from "react";
import LiveLocation from "./LiveLocation";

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
    <div className="mx-auto w-full max-w-5xl space-y-8 pb-10">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="relative overflow-hidden bg-slate-900 px-6 py-10 sm:px-10 sm:py-14">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-200">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              SHIPFLOW TRACKING
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Your delivery, <span className="text-blue-400">in sight.</span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300 sm:text-base">
              Enter your tracking number to see the latest delivery progress and
              follow your parcel&apos;s journey.
            </p>

            <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-white p-2 shadow-xl shadow-black/10 sm:flex-row">
              <div className="flex flex-1 items-center gap-3 px-3">
                <svg
                  className="h-5 w-5 shrink-0 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 9h8M8 13h5"
                  />
                </svg>

                <input
                  type="text"
                  placeholder="Enter your tracking number..."
                  onChange={(e) => setTrack(e.target.value)}
                  value={track}
                  className="h-12 w-full min-w-0 bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400"
                />
              </div>

              <button
                type="button"
                onClick={handleTrack}
                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
              >
                Track parcel
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14m-6-6 6 6-6 6"
                  />
                </svg>
              </button>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Your tracking number can be found in your shipment details.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-6 py-4 sm:px-10">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <svg
              className="h-4 w-4 text-blue-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m9 12 2 2 4-4"
              />
            </svg>
            Secure shipment tracking
          </div>
          <span className="text-xs text-slate-400">
            Track your parcel anytime
          </span>
        </div>
      </div>

      {hasSearched && isSuccess && shipment && (
        <div className="space-y-5">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Tracking number
              </p>
              <h3 className="mt-2 text-lg font-bold tracking-wide text-slate-900">
                {shipment.trackingNumber}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Your shipment&apos;s latest delivery information
              </p>
            </div>

            <div className="flex items-center gap-3 self-start rounded-xl bg-blue-50 px-4 py-3 sm:self-center">
              <span />
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-blue-500">
                  Current status
                </p>
                <p className="mt-0.5 text-sm font-bold capitalize text-blue-700 text-center">
                  {shipment.status.replaceAll("_", " ")}
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-5">
              <h3 className="text-lg font-bold text-slate-900">
                Delivery location
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Follow your rider&apos;s latest available location.
              </p>
            </div>

            <LiveLocation shipmentId={shipment._id.toString()} />
          </div>
        </div>
      )}

      {hasSearched && !isSuccess && (
        <div className="flex items-start gap-4 rounded-2xl border border-red-100 bg-red-50 p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v4m0 4h.01M10.3 3.86 1.82 18a2 2 0 0 0 1.7 3h16.96a2 2 0 0 0 1.7-3L13.7 3.86a2 2 0 0 0-3.4 0Z"
              />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-red-800">
              Unable to find shipment
            </p>
            <p className="mt-1 text-sm text-red-600">
              {error || "No shipment found."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default TrackShipments;
