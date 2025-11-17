'use server';

import getCollection, { URLS_COLLECTION } from '../db';
import { validateUrl } from './validateUrl';
import { UrlEntry } from '@/types';

export async function createShortUrl(
    alias: string,
    url: string
): Promise<{ success: boolean; message: string; data?: UrlEntry }> {
    const isValidUrl = validateUrl(url);
    if (!isValidUrl) {
        return {
            success: false,
            message: 'Invalid URL',
        };
    }

    if (!alias || alias.trim().length === 0) {
        return {
            success: false,
            message: 'Alias cannot be empty',
        };
    }

    // check for invalid char in alias
    if (!/^[a-zA-Z0-9_-]+$/.test(alias)) {
        return {
            success: false,
            message: 'Can only contain letters, numbers, hyphens, and underscores',
        };
    }

    try {
        const collection = await getCollection(URLS_COLLECTION);
        const existingEntry = await collection.findOne({ alias });
        if (existingEntry) {
            return {
                success: false,
                message: 'This alias is already taken',
            };
        }

        const newEntry: UrlEntry = {
            alias,
            url,
        };

        const result = await collection.insertOne(newEntry);

        if (result.acknowledged) {
            return {
                success: true,
                message: 'Short URL created successfully!',
                data: {
                    alias: newEntry.alias,
                    url: newEntry.url,
                },
            };
        } else {
            return {
                success: false,
                message: 'Failed to create short URL',
            };
        }
    } catch (error) {
        console.error('Error creating short URL:', error);
        return {
            success: false,
            message: 'An error occurred',
        };
    }
}