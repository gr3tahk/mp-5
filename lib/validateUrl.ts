export function validateUrl(url: string): boolean {
    try {
        const urlObject = new URL(url);
        // Check if http or https
        return urlObject.protocol === 'http:' || urlObject.protocol === 'https:';
    } catch (err) {
        return false;
    }
}