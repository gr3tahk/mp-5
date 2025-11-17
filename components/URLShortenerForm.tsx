'use client';

import { useState } from 'react';
import { createShortUrl } from '@/lib/createShortUrl';
import {
    TextField,
    Button,
    Alert,
    Paper,
    Typography,
    Container,
} from '@mui/material';

export default function Home() {
    const [url, setUrl] = useState('');
    const [alias, setAlias] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [shortUrl, setShortUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        setShortUrl('');
        setIsLoading(true);

        const result = await createShortUrl(alias, url);

        setIsLoading(false);
        setMessage(result.message);
        setIsError(!result.success);

        if (result.success && result.data) {
            const fullUrl = `${window.location.origin}/${result.data.alias}`;
            setShortUrl(fullUrl);
            setUrl('');
            setAlias('');
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(shortUrl);
        setMessage('Copied to clipboard!');
        setIsError(false);
    };

    return (
        <Container maxWidth="sm" style={{ marginTop: '50px' }}>
            <Typography variant="h4" align="center">
                URL Shortener
            </Typography>

            <Paper style={{ padding: '30px', marginTop: '20px' }}>
                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Long URL"
                        variant="outlined"
                        fullWidth
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        style={{ marginBottom: '20px' }}
                    />

                    <TextField
                        label="Custom Alias"
                        variant="outlined"
                        fullWidth
                        value={alias}
                        onChange={(e) => setAlias(e.target.value)}
                        style={{ marginBottom: '20px' }}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                    >
                        {isLoading ? 'Creating' : 'Shorten URL'}
                    </Button>
                </form>
            </Paper>

            {message && (
                <Alert severity={isError ? 'error' : 'success'} style={{ marginTop: '20px' }}>
                    {message}
                </Alert>
            )}

            {shortUrl && (
                <Paper style={{ padding: '20px', marginTop: '20px' }}>
                    <Typography variant="h6">
                        Short URL:
                    </Typography>
                    <TextField
                        fullWidth
                        value={shortUrl}
                        slotProps={{
                            input: {
                                readOnly: true,
                            }
                        }}
                        style={{ marginBottom: '10px' }}
                    />
                    <Button
                        variant="contained"
                        onClick={copyToClipboard}
                        fullWidth
                    >
                        Copy to Clipboard
                    </Button>
                </Paper>
            )}
        </Container>
    );
}