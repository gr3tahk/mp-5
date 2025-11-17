import Link from 'next/link';
import { Box, Typography } from '@mui/material';

export default function Header() {
    return (
        <Box style={{ backgroundColor: '#1976d2', padding: '16px 32px', marginBottom: '32px' }}>
            <Typography variant="h5" style={{ color: 'white' }}>
                <Link href="/" style={{ textDecoration: 'none', color: 'white' }}>
                    URL Shortener
                </Link>
            </Typography>
        </Box>
    );
}