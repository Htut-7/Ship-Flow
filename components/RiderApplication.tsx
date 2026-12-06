import { getRiderApplication } from '@/lib/action/getRiderApplication.action'
import React from 'react'

async function RiderApplication() {

    const result=await getRiderApplication({
        page: 1,
        pageSize: 10,
    });

    if(!result.success){
        throw new Error(result.message || "Failed to fetch rider application");
    }

    const application=result.data?.application || [];

  return (
    <div>
        <div>
            <h2>Rider Application</h2>
            <div>
                {application.map((item)=>(
                    <div key={item._id.toString()}>
                        <h2>{item.userId.name}</h2>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default RiderApplication