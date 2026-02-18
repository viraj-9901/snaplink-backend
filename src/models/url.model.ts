import mongoose, { Schema, Model } from 'mongoose';
import { IUrl } from '@/types';

const urlSchema = new Schema<IUrl>({
    shortUrl: { 
        type: String, 
        required: true, 
        unique: true 
    },
    originalUrl: { 
        type: String, 
        required: true,
        unique: true,
        index: true
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    expiresAt: { 
        type: Date, 
        default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) 
    } // 7 days default TTL
});

// Index for better query performance
urlSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // MongoDB TTL index

export const Url: Model<IUrl> = mongoose.model<IUrl>("Url", urlSchema);