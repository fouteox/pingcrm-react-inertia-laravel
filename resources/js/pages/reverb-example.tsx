import { Head, Link, useForm } from '@inertiajs/react';
import React from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useReverbNotification } from '@/contexts/reverb-context';
import { liveProps } from '@/wayfinder/routes/features/data-loading';
import reverb from '@/wayfinder/routes/reverb';

interface FormData {
    uuid: string;
    [key: string]: string | number | boolean | File | null;
}

export default function ReverbExample() {
    const { t } = useTranslation();

    const { addUuid } = useReverbNotification();
    const form = useForm<FormData>({
        uuid: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const uuid = crypto.randomUUID();

        form.transform(() => ({
            uuid,
        }));

        form.submit(reverb.store(), {
            preserveScroll: true,
            onSuccess: () => {
                addUuid(uuid);
            },
            onError: (errors) => {
                if (errors.error) {
                    toast.error(errors.error);
                }
            },
        });
    };

    return (
        <>
            <Head title={t('Reverb Demo')} />

            <h1 className="mb-4 text-xl font-bold">{t('Reverb Demo')}</h1>

            <p className="mb-4">{t('This page demonstrates the use of Reverb for real-time notifications. When you click the button below:')}</p>
            <ul className="mb-4 list-inside list-disc space-y-2">
                <li>{t('A background job will be triggered')}</li>
                <li>{t('You can navigate to other pages')}</li>
                <li>{t('A notification will appear after about 5 seconds')}</li>
            </ul>

            <form onSubmit={handleSubmit}>
                <Button type="submit" disabled={form.processing}>
                    {form.processing ? t('Processing') : t('Send')}
                </Button>
            </form>
            <p className="mt-6 text-sm text-muted-foreground">
                <Trans
                    i18nKey="reverb_live_props_hint"
                    components={{
                        code: <code className="text-xs" />,
                        live_props_link: <Link href={liveProps()} className="underline underline-offset-4" />,
                    }}
                />
            </p>
        </>
    );
}

ReverbExample.layout = () => ({
    breadcrumbs: [
        {
            title: 'Reverb Demo',
            href: reverb.index().url,
        },
    ],
});
