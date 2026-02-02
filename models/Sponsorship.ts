import mongoose, { Schema, model, models } from 'mongoose';

const SponsorshipSchema = new Schema({
    event: { type: Schema.Types.ObjectId, ref: 'Event', required: true },
    sponsor: { type: Schema.Types.ObjectId, ref: 'User', required: true }, // The user representing the sponsor
    companyName: { type: String, required: true },
    tier: { type: String, enum: ['gold', 'silver', 'bronze', 'custom'], required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    logoUrl: { type: String },
    websiteUrl: { type: String },
    createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

const Sponsorship = models.Sponsorship || model('Sponsorship', SponsorshipSchema);

export default Sponsorship;
