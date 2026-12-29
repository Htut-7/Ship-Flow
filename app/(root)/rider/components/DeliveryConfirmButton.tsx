import React from "react";

function DeliveryConfirmButton() {
  return (
    <div className="pt-3">
      <button
        type="submit"
        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-blue-100"
      >
        <span>Confirm Delivery</span>
        <span className="transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </button>
    </div>
  );
}

export default DeliveryConfirmButton;