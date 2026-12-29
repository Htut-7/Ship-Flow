import React from "react";
import DeliveryForm from "./DeliveryForm";

function DeliveryConfirmation({
  onClose,
  shipmentId,
}: {
  onClose: () => void;
  shipmentId: string;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              ShipFlow / Rider
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              Complete Shipment
            </h2>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close delivery confirmation"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-6 sm:p-7">
          <DeliveryForm shipmentId={shipmentId} />
        </div>
      </div>
    </div>
  );
}

export default DeliveryConfirmation;