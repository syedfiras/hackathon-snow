import mongoose, { Schema, model, models } from 'mongoose';

const RegistrationSchema = new Schema({
    event: { type: Schema.Types.ObjectId, ref: 'Event', required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['registered', 'checked-in', 'cancelled'], default: 'registered' },
    qrCode: { type: String }, // Can store the QR code data or URL
    checkedInAt: { type: Date },
    createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

// Prevent duplicate registration for same event/user
RegistrationSchema.index({ event: 1, user: 1 }, { unique: true });

const Registration = models.Registration || model('Registration', RegistrationSchema);

export default Registration;
