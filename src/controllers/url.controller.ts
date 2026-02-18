import { Request, Response } from 'express';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { urlService } from '../services/url.service';
import { logger } from '../config/logger';

export class UrlController {
    createShortUrl = asyncHandler(async (req: Request, res: Response): Promise<void> => {
        const url = await urlService.createShortUrl(req.body);
        ApiResponse.created(res, {shortenUrl: url}, 'Short URL created successfully');
    });

    expandShortUrl = asyncHandler(async (req: Request, res: Response): Promise<void> => {
        const url = await urlService.expandShortUrl(req.body);
        ApiResponse.created(res, {expandedUrl: url}, 'Original URL retrieved successfully');
    });

    getOriginalUrl = asyncHandler(async (req: Request, res: Response): Promise<void> => {
        let shortCode = req.params.shortCode as string;
        const url = await urlService.getOriginalUrl(shortCode);
        ApiResponse.created(res, url, 'Original URL retrieved successfully');
    })
}

export const urlController = new UrlController();