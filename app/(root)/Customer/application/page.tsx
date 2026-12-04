import Navbar from '@/components/Navbar'
import React from 'react'
import Sidebar from '../component/Sidebar'
import RiderForm from '../component/RiderForm'
import { auth } from '@/auth'

async function page() {

    const session=await auth();

    if(!session?.user?.email){
        throw new Error("Unauthorized");
    }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <Navbar />
      </header>

      <div className="flex min-h-[calc(100vh-73px)]">
        <Sidebar />

        <main className="min-w-0 flex-1 px-4 py-6 md:px-6 lg:px-8">
          <RiderForm username={session?.user.name || ""} email={session?.user.email || ""}/>
        </main>

        </div>
      </div>
  )
}

export default page