"use client";

import { riderApplication } from "@/lib/action/riderApplication.action";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import ROUTES from "@/ROUTES";

interface riderProps {
  username: string;
  email: string;
}

function RiderForm({ username, email }: riderProps) {
  const [type, setType] = useState("");
  const [number, setNumber] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const router=useRouter();

  const formHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    if (!type || !number || !selectedImage) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const result = await riderApplication({
        vehicleType: type,
        vehicleNumber: number,
        vehicleImage: selectedImage,
      });

     

      if (!result.success) {
        throw new Error(result.message || "Failed to submit the application");
      }

      toast.success(result.message);
      setNumber("");
      setType("");
      setSelectedImage(null);
      router.push(ROUTES.CUSTOMER);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
        <div className="border-b border-slate-200 bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-8">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white/15 text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="h-8 w-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 17h8m-8-4h8m-8-4h3m-5 12h10a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white">Become a Rider</h2>
          <p className="mt-2 text-sm leading-6 text-blue-100">
            Submit your vehicle information to apply for a rider account. Our
            admin team will review your application.
          </p>
        </div>

        <div className="px-8 py-8">
          <form className="space-y-6" onSubmit={formHandler}>
            <div>
              <h3 className="mb-1 text-base font-semibold text-slate-800">
                Personal Information
              </h3>
              <p className="mb-5 text-sm text-slate-500">
                Your account information is automatically provided.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Username
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    readOnly
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    readOnly
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h3 className="mb-1 text-base font-semibold text-slate-800">
                Vehicle Information
              </h3>
              <p className="mb-5 text-sm text-slate-500">
                Provide the details of the vehicle you will use for deliveries.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Vehicle Type
                  </label>
                  <select
                    onChange={(e) => setType(e.target.value)}
                    value={type}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  >
                    <option value="">Select vehicle type</option>
                    <option value="car">Car</option>
                    <option value="bike">Bike</option>
                    <option value="van">Van</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Vehicle Number
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your vehicle license number"
                    onChange={(e) => setNumber(e.target.value)}
                    value={number}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Vehicle Image
                  </label>
                  <div className="min-w-0 flex-1">
                    <p className="mb-2 text-sm font-medium text-gray-800">
                      Add your vehicle Image
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setSelectedImage(e.target.files?.[0] || null)
                      }
                      className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-white text-sm text-gray-600 file:mr-4 file:cursor-pointer file:border-0 file:bg-blue-50 file:px-4 file:py-3 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
                    />
                    <p className="mt-2 text-xs text-gray-500">
                      JPG, PNG or WebP. Maximum size 5 MB.
                    </p>
                    {selectedImage && (
                      <p className="mt-2 truncate text-xs font-medium text-blue-600">
                        Selected: {selectedImage.name}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <div className="mb-5 flex items-start gap-3 rounded-xl bg-blue-50 p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                  className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m0 3h.008v.008H12v-.008zM10.34 3.94 2.88 17.25A1.5 1.5 0 004.19 19.5h15.62a1.5 1.5 0 001.31-2.25L13.66 3.94a1.5 1.5 0 00-3.32 0z"
                  />
                </svg>
                <p className="text-xs leading-5 text-blue-800">
                  Your application will be reviewed by an administrator. You
                  will receive rider access after your application is approved.
                </p>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.99]"
              >
                {loading ? "Loading" : "Submit Application"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RiderForm;
