import mongoose from 'mongoose';

const DriverSchema = new mongoose.Schema({
    user_id: { type: String, required: true, unique: true }, // Auth Service user ID
    status: { type: String, enum: ['AVAILABLE', 'OFFLINE', 'ON_RIDE'], default: 'OFFLINE' },
    vehicle_details: {
        model: String,
        plate_number: String,
        color: String
    },
    current_location: {
        lat: Number,
        lng: Number
    },
    rating: { type: Number, default: 5.0 },
    current_ride_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Ride', default: null }
}, {
    timestamps: true
});

const Driver = mongoose.model('Driver', DriverSchema);
export default Driver;
