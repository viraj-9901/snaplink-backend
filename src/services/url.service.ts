import { Url } from '../models/url.model';
import { ApiError } from '../utils/ApiError';
import { IUrl } from '../types';
import { logger } from '../config/logger';
import { config } from '../config';
import { nanoid } from 'nanoid';
import axios, { AxiosResponse } from 'axios';

export class UrlService {
    async createShortUrl(data: { originalUrl: string}): Promise<IUrl> {
        const baseUrl = config.baseUrl.url;
        
        if(!baseUrl) throw ApiError.internal('Base URL is not defined');

        // Validate URL format
        let parsedUrl: URL;
        try {
            parsedUrl = new URL(data.originalUrl);
        } catch {
            throw new Error('Invalid URL format');
        }

        // Normalize the URL (lowercase hostname)
        const normalizedUrl = `${parsedUrl.protocol}//${parsedUrl.host.toLowerCase()}${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`;

        // Prevent shortening our own short URLs
        if (normalizedUrl.startsWith(baseUrl)) {
            throw new Error('Cannot shorten an already shortened URL from this service');
        }

        // Check if already shortened
        const existing: IUrl | null = await Url.findOne({ originalUrl: normalizedUrl });
        if(existing) {
            return existing
        };

        const maxAttempts = 5;

        for(let attempt = 0; attempt < maxAttempts; attempt++) {
            const shortCode = nanoid(8);
            const shortUrl = `${baseUrl}/${shortCode}`;

            try {
                const doc = await Url.create({
                    shortUrl,
                    originalUrl: normalizedUrl,
                    createdAt: new Date(),
                });
                logger.info(`Short URL created: ${shortUrl} for original URL: ${normalizedUrl}`);
                return doc;
            } catch (error) {
                if ((error as any).code === 11000) {
                    continue;
                }
                throw error;
            }
        }
        throw new Error('Failed to generate unique short code after maximum attempts');
    }

    async expandShortUrl(data: { shortUrl: string}): Promise<IUrl | string> {
        // Validate URL
        let parsedUrl: URL;
        try {
            parsedUrl = new URL(data.shortUrl);
        } catch {
            console.log('Invalid URL format');
            throw new Error('Invalid URL format');
        }

        if(parsedUrl.origin === config.baseUrl.url) {
            // Check cache
            const cached: IUrl | null = await Url.findOne({ shortUrl: data.shortUrl });
            if (cached) {
                logger.info(`Short URL found in cache: ${data.shortUrl}`);
                return cached;
            }

            return "Short URL might be deleted or generate a long ago";
        }
        console.log("resolving external url: ", data.shortUrl)
        let currentUrl = data.shortUrl;
        let redirects = 0;
        const maxAttempts = 5;

        while (redirects < maxAttempts) {
            try {
                const response: AxiosResponse = await axios.head(currentUrl, {
                    maxRedirects: 0,
                    validateStatus:  () => true, // Accept all status codes
                    timeout: 10000, // 10 second timeout
                });
                console.log("response: ", response)
                if (response.status >= 300 && response.status < 400) {
                    // It's a redirect
                    const location = response.headers.location;
                    if (!location) {
                        throw new Error('Redirect without Location header');
                    }
                    currentUrl = location.startsWith('http') 
                        ? location 
                        : new URL(location, currentUrl).href;
                    redirects++;
                } else if (response.status >= 200 && response.status < 300) {
                    // Success - we've reached the final URL
                    let doc
                    // Only cache if we actually resolved to a different URL
                    if (currentUrl !== data.shortUrl) {
                        doc = await Url.create({ 
                            shortUrl: data.shortUrl, 
                            originalUrl: currentUrl 
                        });
                        logger.info(`Short URL expanded: ${data.shortUrl} to original URL: ${currentUrl}`);
                        return doc;
                    }
                    // return currentUrl;
                } else {
                    // Client or server error
                    throw new Error(`URL returned status ${response.status}`);
                }
            } catch (error) {
                // If HEAD fails (some servers don't support HEAD), try GET
                if (axios.isAxiosError(error) && error.code !== 'ECONNABORTED') {
                    try {
                        const getResponse: AxiosResponse = await axios.get(currentUrl, {
                            maxRedirects: 0,
                            validateStatus:  () => true,
                            timeout: 10000,
                        });

                        if (getResponse.status >= 300 && getResponse.status < 400) {
                            const location = getResponse.headers.location;
                            if (!location) {
                                throw new Error('Redirect without Location header');
                            }
                            currentUrl = location.startsWith('http')
                                ? location
                                :  new URL(location, currentUrl).href;
                            redirects++;
                            continue;
                        } else if (getResponse.status >= 200 && getResponse.status < 300) {
                            return currentUrl;
                        } else {
                            throw new Error(`URL returned status ${getResponse.status}`);
                        }

                    } catch (getError) {
                        throw new Error(`Failed to resolve URL: ${getError}`);
                    }
                } else {
                    throw new Error(`Failed to resolve URL: ${error}`);
                }
            }
        }
        throw new Error('Too many redirects');
    }

    async getOriginalUrl(data: string): Promise<string> {
        console.log(`url: ${config.baseUrl.url}/${data}`)
        const cached: IUrl | null = await Url.findOne({ shortUrl: `${config.baseUrl.url}/${data}` });
        if (cached) {
            logger.info(`Short URL found in cache-getOriginalUrl : ${cached}`);
            return cached.originalUrl;
        }
        return "Short URL might be deleted or generate a long ago";
    }
}

export const urlService = new UrlService();