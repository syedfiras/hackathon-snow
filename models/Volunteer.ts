import mongoose, { Schema, model, models } from 'mongoose';

const VolunteerSchema = new Schema({
    event: { type: Schema.Types.ObjectId, ref: 'Event', required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    roles: [{ type: String }], // e.g. "usher", "registration", "tech-support"
    status: { type: String, enum: ['pending', 'approved', 'declined'], default: 'pending' },
    assignedTasks: [{
        description: String,
        status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' }
    }],
    createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

const Volunteer = models.Volunteer || model('Volunteer', VolunteerSchema);

export default Volunteer;
