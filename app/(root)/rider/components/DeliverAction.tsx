"use client";

import React, { useState } from 'react'
import DeliveryConfirmation from './DeliveryConfirmation';

function DeliverAction() {

  const [isOpen,setIsOpen]=useState(false);

  const handleOpen=()=>{
    setIsOpen(true);
  }

  return (
    <div>
        <div>
            <button type='button' onClick={handleOpen}>
              <span>Delivered</span>
              <span>→</span>
            </button>
        </div>

        {isOpen && (
          <DeliveryConfirmation onClose={()=>setIsOpen(false)}/>
        )}

    </div>
  )
}

export default DeliverAction