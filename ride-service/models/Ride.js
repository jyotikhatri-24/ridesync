import mongoose from 'mongoose';

const RideSchema = new mongoose.Schema({
    rider_id: { type: String, required: true },
    driver_id: { type: String, default: null },
    pickup_location: { type: String, required: true },
    drop_location: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['REQUESTED', 'MATCHED', 'ACCEPTED', 'STARTED', 'COMPLETED', 'CANCELLED'], 
        default: 'REQUESTED' 
    },
    fare: { type: Number, default: 0 },
    timestamps: {
        requested_at: { type: Date, default: Date.now },
        matched_at: { type: Date },
        accepted_at: { type: Date },
        started_at: { type: Date },
        completed_at: { type: Date }
    }
}, {
    timestamps: true
});

const Ride = mongoose.model('Ride', RideSchema);
export default Ride;
