import React, { useState } from "react";
import DeliveryConfirmButton from "./DeliveryConfirmButton";

function DeliveryForm() {
  const [image, setImage] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [note, setNotes] = useState("");

  return (
    <div>
      <div>
        <h2>Delivery Confirmation</h2>
        <p>
          Complete the delivery by providing the required information and
          uploading proof of delivery.
        </p>
      </div>

      <form>
        <div>
          <label>Delivery Photo</label>
          <input
            type="file"
            accept="image/*"
            required
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />

          <label>Receiver&apos;s Name</label>
          <input
            type="text"
            placeholder="Enter Receiver's name"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />

          <label>Delivery Notes (Optional)</label>
          <textarea
            placeholder="Enter additional delivery information"
            onChange={(e) => setNotes(e.target.value)}
            value={note}
          />
        </div>
        <DeliveryConfirmButton />
      </form>
    </div>
  );
}

export default DeliveryForm;
