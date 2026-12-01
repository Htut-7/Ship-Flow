import { getRiders } from '@/lib/action/getRiders.action'
import React from 'react'

async function RiderTable() {

    const result=await getRiders({
        page: 1,
        pageSize: 10,
        search: "",
    });

    if(!result.success){
        throw new Error(result.message || "Failed to fetch Riders data");
    };

    const riders=result.data?.rider || [];

  return (
    <div>
        <div>
            <h2>All Riders</h2>
            <p>{riders.length}</p>
        </div>
    </div>
  )
}

export default RiderTable