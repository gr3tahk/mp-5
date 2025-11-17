import { redirect } from 'next/navigation';
import { getUrlByAlias } from '@/lib/getUrlByAlias';

export default async function AliasPage({
                                            params,
                                        }: {
    params: Promise<{ alias: string }>;
}) {
    const { alias } = await params;

    const urlEntry = await getUrlByAlias(alias);

    if (urlEntry) {
        redirect(urlEntry.url);
    } else {
        redirect('/');
    }
}