import Navbar from '@/components/Navbar'
import React from 'react'
import RiderBar from '../../components/RiderBar'
import ShipmentDetails from '../../components/ShipmentDetails';


async function page({params} : {params: Promise<{shipmentId: string}>}) {

    const {shipmentId}=await params;
    
  return (
    <div>
      <div>
        <header className="border-b border-gray-200 bg-white">
          <Navbar />
        </header>

        <div className="flex min-h-[calc(100vh-73px)]">
          <RiderBar />

          <main className="min-w-0 flex-1 px-4 py-6 md:px-6 lg:px-8">
            <ShipmentDetails shipmentId={shipmentId}/>
          </main>
        </div>
      </div>
    </div>
  )
}

export default page