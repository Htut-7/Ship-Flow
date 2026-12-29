"use client";

import React, { useState } from "react";
import DeliveryConfirmation from "./DeliveryConfirmation";

function DeliverAction({ shipmentId }: { shipmentId: string }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  return (
    <div>
      <div>
        <button
          type="button"
          onClick={handleOpen}
          className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-[0.98]"
        >
          <span>Complete Delivery</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>

      {isOpen && (
        <DeliveryConfirmation
          onClose={() => setIsOpen(false)}
          shipmentId={shipmentId}
        />
      )}
    </div>
  );
}

export default DeliverAction;