import { Request } from 'express';
import { Document } from 'mongoose';

export interface IUrl extends Document {
    shortUrl: string;
    originalUrl: string;
    createdAt: Date;
    expiresAt?: Date;
}