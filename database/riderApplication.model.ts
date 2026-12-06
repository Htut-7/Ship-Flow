import { Schema, Types, Document, models, model } from "mongoose";

export interface IRiderApplication{
    _id: Types.ObjectId;
    userId: Types.ObjectId;
    vehicleType: string;
    vehicleNumber: string;
    vehicleImage: string;
    status: string;
}

export interface IRiderApplicationDoc extends IRiderApplication, Document {}

const riderApplicationSchema= new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
        vehicleType:{
            type: String,
            required: true,
            enum: ["car","bike","van"],
        },
        vehicleNumber:{
            type: String,
            required: true,
        },
        vehicleImage:{
            type: String,
            required: true,
        },
        status:{
            type: String,
            required: true,
            enum: ["pending","approved","rejected"],
            default: "pending",
        }
    },{timestamps: true}
);

const RiderApplication=models.RiderApplication || model<IRiderApplication>("RiderApplication",riderApplicationSchema);
export default RiderApplication;