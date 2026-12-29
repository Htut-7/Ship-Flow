import React from 'react'
import DeliveryForm from './DeliveryForm'

function DeliveryConfirmation({onClose}: {onClose: ()=>void}) {
  return (
    <div>
        <button onClick={onClose} type='button'>Close</button>

        <div>
            <DeliveryForm/>
        </div>
    </div>
  )
}

export default DeliveryConfirmation