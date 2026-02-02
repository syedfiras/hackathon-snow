import mongoose, { Schema, model, models } from 'mongoose';

const EventSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String },
    startDateTime: { type: Date, required: true },
    endDateTime: { type: Date, required: true },
    location: { type: String },
    imageUrl: { type: String },
    price: { type: String },
    isFree: { type: Boolean, default: false },
    url: { type: String },
    organizer: { type: Schema.Types.ObjectId, ref: 'User' },
    category: { type: String }, // e.g., Tech, Music, Health
    createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

const Event = models.Event || model('Event', EventSchema);

export default Event;
