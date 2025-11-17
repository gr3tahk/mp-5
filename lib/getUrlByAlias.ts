'use server';

import getCollection, { URLS_COLLECTION } from '../db';
import { UrlEntry } from '@/types';

export async function getUrlByAlias(alias: string): Promise<UrlEntry | null> {
    try {
        const collection = await getCollection(URLS_COLLECTION);
        const entry = await collection.findOne({ alias });

        if (entry) {
            return {
                alias: entry.alias,
                url: entry.url,
            };
        }

        return null;
    } catch (error) {
        console.error('Error:', error);
        return null;
    }
}