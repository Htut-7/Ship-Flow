"use client";

import React, { useState } from "react";
import DeliveryConfirmButton from "./DeliveryConfirmButton";
import { CompleteDelivery } from "@/lib/action/CompleteDelivery.action";

function DeliveryForm({ shipmentId }: { shipmentId: string }) {
  const [image, setImage] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [note, setNotes] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = await CompleteDelivery({
      shipmentId,
      image,
      receivedBy: name,
      note,
    });

    if (!result.success) {
      throw new Error(result.message || "Failed to deliver the shipment");
    }

    setImage(null);
    setName("");
    setNotes("");
  };

  return (
    <div className="w-full space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Final delivery step
          </span>
        </div>

        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Delivery Confirmation
        </h2>

        <p className="max-w-md text-sm leading-relaxed text-slate-500">
          Confirm that the parcel has been successfully handed over. Provide
          the recipient&apos;s information and upload a delivery photo as proof.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-700">
            Delivery Photo <span className="text-red-500">*</span>
          </label>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center transition hover:border-blue-400 hover:bg-blue-50/40">
            <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.7}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 7.5 12 3m0 0L7.5 7.5M12 3v13.5"
                />
              </svg>
            </span>

            <span className="text-sm font-semibold text-slate-800">
              {image ? image.name : "Click to upload delivery photo"}
            </span>

            <span className="mt-1 text-xs text-slate-500">
              PNG, JPG or JPEG
            </span>

            <input
              type="file"
              accept="image/*"
              required
              className="hidden"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
            />
          </label>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-700">
            Receiver&apos;s Name <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.7}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19.128a9.38 9.38 0 0 0 4.5-2.472M15 19.128v-.003c0-1.05-.28-2.04-.77-2.89M15 19.128A9.4 9.4 0 0 1 12 19.5a9.4 9.4 0 0 1-3-.372m0 0v-.003c0-1.05.28-2.04.77-2.89m-.77 2.893a9.38 9.38 0 0 1-4.5-2.472M9 16.238a5.25 5.25 0 1 1 6 0M15 8.25a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>

            <input
              type="text"
              placeholder="Enter receiver's full name"
              required
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-700">
            Delivery Notes <span className="font-normal text-slate-400">(Optional)</span>
          </label>

          <textarea
            placeholder="Add any additional delivery information..."
            rows={4}
            className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            onChange={(e) => setNotes(e.target.value)}
            value={note}
          />
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
          <div className="flex items-start gap-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
              />
            </svg>
            <p className="text-xs leading-relaxed text-blue-800">
              Please make sure the delivery photo clearly shows the completed
              handover. Submitting this form will mark the shipment as delivered.
            </p>
          </div>
        </div>

        <div className="pt-1">
          <DeliveryConfirmButton />
        </div>
      </form>
    </div>
  );
}

export default DeliveryForm;