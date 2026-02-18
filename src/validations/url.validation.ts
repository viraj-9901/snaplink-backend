import { z } from 'zod';

export const createShortUrlSchema = z.object({
    body: z.object({
        originalUrl: z
            .string()
            .url({
                message: 'Invalid URL format',
            })
            .min(1, 'Original URL cannot be empty'),
    }),
});

export const expandShortUrlSchema = z.object({
    body: z.object({
        shortUrl: z
            .string()
            .min(1, 'Short URL cannot be empty'),
    }),
});

export const shortUrlCodeSchema = z.object({
    params: z.object({
        shortCode: z
            .string()
            .min(8, 'Short URL code must be at least 8 characters long'),
    })
})

export type CreateShortUrlInput = z.infer<typeof createShortUrlSchema>;
export type ExpandShortUrlInput = z.infer<typeof expandShortUrlSchema>;
export type ShortUrlCodeInput = z.infer<typeof shortUrlCodeSchema>;