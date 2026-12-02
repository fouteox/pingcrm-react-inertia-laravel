import { Head, useForm } from '@inertiajs/react';
import { Upload, X } from 'lucide-react';
import type { FormEvent } from 'react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { InputError } from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { submitFileUploads } from '@/wayfinder/App/Http/Controllers/Feature/FormController';
import fr from './file-uploads.fr';

type UploadForm = {
    photo: File | null;
    files: File[];
};

type Translate = ReturnType<typeof usePageTranslation>['t'];

function formatFileSize(bytes: number, t: Translate): string {
    if (bytes < 1024) {
        return t('{{size}} B', { size: bytes });
    }

    if (bytes < 1024 * 1024) {
        return t('{{size}} KB', { size: (bytes / 1024).toFixed(1) });
    }

    return t('{{size}} MB', { size: (bytes / (1024 * 1024)).toFixed(1) });
}

export default function FileUploads() {
    const { t } = usePageTranslation(fr);

    const form = useForm<UploadForm>({
        photo: null,
        files: [],
    });
    const { photo, files } = form.data;

    // Le serveur valide chaque document sous « files.* » : ses erreurs arrivent
    // sous « files.0 », « files.1 », et non sous « files ».
    const fileErrors = form.errors as Record<string, string | undefined>;

    // Les erreurs par document sont indexées : dès que la liste change, les
    // index ne désignent plus les mêmes fichiers. L'erreur de la photo reste.
    function selectFiles(selection: File[]) {
        const stale = Object.keys(fileErrors).filter((key) => key === 'files' || key.startsWith('files.'));

        // Sans argument, clearErrors() effacerait toutes les erreurs.
        if (stale.length > 0) {
            form.clearErrors(...(stale as Parameters<typeof form.clearErrors>));
        }

        form.setData('files', selection);
    }

    function removeFile(index: number) {
        selectFiles(files.filter((_, fileIndex) => fileIndex !== index));
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        form.submit(submitFileUploads(), {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
            },
        });
    }

    return (
        <>
            <Head title={t('File Uploads')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="File Uploads" docs="the-basics/file-uploads" controller="app/Http/Controllers/Feature/FormController.php">
                    {t('File upload handling with progress tracking using useForm.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title={t('Upload Files')} description={t('Single photo upload and multiple file uploads with progress tracking.')}>
                        <form className="space-y-6" onSubmit={submit}>
                            <div className="space-y-2">
                                <Label htmlFor="photo">{t('Photo (Single Image)')}</Label>
                                <div className="flex items-center gap-3">
                                    <label
                                        htmlFor="photo"
                                        className="flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-black/10 px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary dark:border-white/10"
                                    >
                                        <Upload className="size-4" />
                                        {photo ? photo.name : t('Choose image...')}
                                    </label>
                                    <input
                                        id="photo"
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(event) => form.setData('photo', event.target.files?.[0] ?? null)}
                                    />
                                    {photo && (
                                        <Button variant="ghost" size="sm" aria-label={t('Remove photo')} onClick={() => form.setData('photo', null)}>
                                            <X className="size-4" />
                                        </Button>
                                    )}
                                </div>
                                {photo && <p className="text-xs text-muted-foreground">{formatFileSize(photo.size, t)}</p>}
                                <InputError message={form.errors.photo} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="files">{t('Documents (Multiple Files)')}</Label>
                                <div>
                                    <label
                                        htmlFor="files"
                                        className="flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-black/10 px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary dark:border-white/10"
                                    >
                                        <Upload className="size-4" />
                                        {t('Choose files... (max 5)')}
                                    </label>
                                    <input
                                        id="files"
                                        type="file"
                                        multiple
                                        className="hidden"
                                        onChange={(event) => selectFiles([...(event.target.files ?? [])])}
                                    />
                                </div>

                                {files.length > 0 && (
                                    <div className="space-y-1 pt-1">
                                        {files.map((file, index) => (
                                            <div key={`${file.name}-${file.size}-${file.lastModified}`} className="space-y-1">
                                                <div className="flex items-center justify-between rounded bg-muted px-3 py-1.5 text-sm">
                                                    <span className="truncate">{file.name}</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs text-muted-foreground">{formatFileSize(file.size, t)}</span>
                                                        <button
                                                            type="button"
                                                            aria-label={t('Remove {{name}}', { name: file.name })}
                                                            className="text-muted-foreground hover:text-foreground"
                                                            onClick={() => removeFile(index)}
                                                        >
                                                            <X className="size-3" />
                                                        </button>
                                                    </div>
                                                </div>
                                                <InputError message={fileErrors[`files.${index}`]} />
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <InputError message={form.errors.files} />
                            </div>

                            {form.progress && (
                                <div className="space-y-1">
                                    <div className="flex items-center justify-between text-sm">
                                        <span>{t('Uploading...')}</span>
                                        <span>{form.progress.percentage}%</span>
                                    </div>
                                    <div className="w-full rounded-full bg-secondary">
                                        <div
                                            className="h-3 rounded-full bg-primary transition-all"
                                            style={{ width: `${form.progress.percentage}%` }}
                                        />
                                    </div>
                                </div>
                            )}

                            <Button type="submit" disabled={form.processing || (!photo && files.length === 0)}>
                                {form.processing ? t('Uploading...') : t('Upload')}
                            </Button>
                        </form>
                    </FeatureCard>

                    <div className="space-y-6">
                        <FeatureCard
                            infoCard
                            title={t('Upload State')}
                            description={t(
                                "Tip: If you're on a fast network, throttle it in DevTools (Network → Slow 3G) to see the progress percentage in action.",
                            )}
                        >
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">processing</span>
                                    <Badge variant={form.processing ? 'default' : 'secondary'}>{String(form.processing)}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">progress</span>
                                    <Badge variant="secondary">{form.progress ? `${form.progress.percentage}%` : 'null'}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">isDirty</span>
                                    <Badge variant={form.isDirty ? 'default' : 'secondary'}>{String(form.isDirty)}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">hasErrors</span>
                                    <Badge variant={form.hasErrors ? 'destructive' : 'secondary'}>{String(form.hasErrors)}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">wasSuccessful</span>
                                    <Badge variant={form.wasSuccessful ? 'default' : 'secondary'}>{String(form.wasSuccessful)}</Badge>
                                </div>
                            </div>
                        </FeatureCard>

                        <FeatureCard infoCard title={t('Selected Files')}>
                            {photo || files.length > 0 ? (
                                <div className="space-y-2 text-sm">
                                    {photo && (
                                        <div>
                                            <span className="font-medium">{t('Photo:')} </span>
                                            {photo.name} ({formatFileSize(photo.size, t)})
                                        </div>
                                    )}
                                    {files.length > 0 && (
                                        <div>
                                            <Rich
                                                text="<label>Files: </label>{{count}} selected"
                                                values={{ count: files.length }}
                                                components={{ label: <span className="font-medium" /> }}
                                            />
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">{t('No files selected.')}</p>
                            )}
                        </FeatureCard>
                    </div>
                </div>
            </div>
        </>
    );
}

FileUploads.layout = () => ({
    breadcrumbs: [{ title: 'Forms' }, { title: 'File Uploads' }],
});
