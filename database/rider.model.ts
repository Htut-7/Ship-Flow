import { Schema, Types, Document, model, models } from "mongoose";

export interface IRider{
    _id: Types.ObjectId;
    userId: Types.ObjectId;
    vehicleType: string;
    vehicleNumber: string;
    availability: string;
    isActive: boolean;
    currentLocation: {
        latitude: number | null;
        longitude: number | null;
        updatedAt: Date | null;
    }
}

export interface IRiderDoc extends IRider, Document{}

const riderSchema= new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
        vehicleType: {
            type: String,
            enum: [
                "car",
                "bike",
                "van",
            ],
            required: true,
        },
        vehicleNumber: {
            type: String,
            required: true,
        },
        availability: {
            type: String,
            enum: ["available","unavailable"],
            required: true,
            default: "available",
        },
        isActive: {
            type: Boolean,
            required: true,
            default: true,
        },
        currentLocation: {
            latitude: {
                type: Number,
                default: null,
            },
            longitude: {
                type: Number,
                default: null,
            },
            updatedAt: {
                type: Date,
                default: null,
            }
        }

    },{timestamps: true}
);

riderSchema.index({userId: 1}, {unique: true});

const Rider=models.Rider || model<IRider>("Rider",riderSchema);
export default Rider;