import Navbar from "@/components/Navbar";
import React from "react";
import Sidebar from "../../component/Sidebar";
import ShipmentDetails from "@/components/ShipmentDetails";

async function page({ params }: { params: Promise<{ shipmentId: string }> }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <Navbar />
      </header>

      <div className="flex min-h-[calc(100vh-73px)]">
        <Sidebar />

        <main className="min-w-0 flex-1 px-4 py-6 md:px-6 lg:px-8">
          <ShipmentDetails params={params} />
        </main>
      </div>
    </div>
  );
}

export default page;
