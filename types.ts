import { ObjectId } from 'mongodb';

export type UrlEntry = {
    _id?: ObjectId;
    alias: string;
    url: string;
};