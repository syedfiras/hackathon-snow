import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema({
    clerkId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    firstName: { type: String },
    lastName: { type: String },
    photo: { type: String },
    role: { type: String, enum: ['admin', 'organizer', 'attendee'], default: 'attendee' },
    createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

const User = models.User || model('User', UserSchema);

export default User;
