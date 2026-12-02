import { Form, Head, usePage } from '@inertiajs/react';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { InputError } from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { submitDottedKeys } from '@/wayfinder/App/Http/Controllers/Feature/FormController';

type Tag = {
    id: number;
    value: string;
};

export default function DottedKeys() {
    const { t } = useTranslation();
    const parsedData = usePage().flash.parsedData as Record<string, unknown> | undefined;
    const [tags, setTags] = useState<Tag[]>([{ id: 1, value: '' }]);

    function addTag() {
        setTags((current) => [...current, { id: (current.at(-1)?.id ?? 0) + 1, value: '' }]);
    }

    function removeTag(id: number) {
        setTags((current) => current.filter((tag) => tag.id !== id));
    }

    function updateTag(id: number, value: string) {
        setTags((current) => current.map((tag) => (tag.id === id ? { ...tag, value } : tag)));
    }

    return (
        <>
            <Head title={t('Dotted Keys')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Dotted Keys"
                    docs="the-basics/forms#dotted-key-notation"
                    controller="app/Http/Controllers/Feature/FormController.php"
                >
                    Nested objects, arrays, and escaped dots in form field names.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Nested Form Fields"
                        description={
                            <>
                                Dotted notation creates nested objects: <code className="text-xs">user.name</code> becomes{' '}
                                <code className="text-xs">{'{ user: { name: ... } }'}</code>.
                            </>
                        }
                    >
                        <Form {...submitDottedKeys.form()} className="space-y-6">
                            {({ errors, processing, isDirty, recentlySuccessful }) => (
                                <>
                                    <fieldset className="space-y-3 rounded-lg border border-black/10 p-4 dark:border-white/10">
                                        <legend className="px-2 text-sm font-semibold">
                                            User (<code className="text-xs">user.*</code>)
                                        </legend>
                                        <div className="space-y-2">
                                            <Label htmlFor="dk-user-name">Name</Label>
                                            <Input id="dk-user-name" name="user.name" placeholder="John Doe" />
                                            <InputError message={errors['user.name']} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="dk-user-email">Email</Label>
                                            <Input id="dk-user-email" type="text" name="user.email" placeholder="john@example.com" />
                                            <InputError message={errors['user.email']} />
                                        </div>
                                    </fieldset>

                                    <fieldset className="space-y-3 rounded-lg border border-black/10 p-4 dark:border-white/10">
                                        <legend className="px-2 text-sm font-semibold">
                                            Address (<code className="text-xs">address.*</code>)
                                        </legend>
                                        <div className="space-y-2">
                                            <Label htmlFor="dk-address-street">Street</Label>
                                            <Input id="dk-address-street" name="address.street" placeholder="123 Main St" />
                                            <InputError message={errors['address.street']} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="dk-address-city">City</Label>
                                            <Input id="dk-address-city" name="address.city" placeholder="Springfield" />
                                            <InputError message={errors['address.city']} />
                                        </div>
                                    </fieldset>

                                    <fieldset className="space-y-3 rounded-lg border border-black/10 p-4 dark:border-white/10">
                                        <legend className="px-2 text-sm font-semibold">
                                            Tags (<code className="text-xs">tags[]</code>)
                                        </legend>
                                        {tags.map((tag, index) => (
                                            <div key={tag.id} className="flex items-center gap-2">
                                                <Input
                                                    name="tags[]"
                                                    aria-label={`Tag ${index + 1}`}
                                                    value={tag.value}
                                                    onChange={(event) => updateTag(tag.id, event.target.value)}
                                                    placeholder={`Tag ${index + 1}`}
                                                />
                                                {tags.length > 1 && (
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        aria-label={`Remove tag ${index + 1}`}
                                                        onClick={() => removeTag(tag.id)}
                                                    >
                                                        <X className="size-4" />
                                                    </Button>
                                                )}
                                            </div>
                                        ))}
                                        <Button type="button" variant="outline" size="sm" onClick={addTag}>
                                            <Plus className="mr-1 size-4" />
                                            Add Tag
                                        </Button>
                                    </fieldset>

                                    <div className="flex items-center gap-2 pt-2">
                                        <Button type="submit" disabled={processing}>
                                            {processing ? 'Submitting...' : 'Submit'}
                                        </Button>
                                        {isDirty && <span className="text-sm text-muted-foreground">Unsaved changes</span>}
                                        {recentlySuccessful && <span className="text-sm text-green-600">Saved!</span>}
                                    </div>
                                </>
                            )}
                        </Form>
                    </FeatureCard>

                    <div className="space-y-6">
                        <FeatureCard infoCard title="Parsed Request Data" description="The server echoes back the parsed data structure via flash.">
                            {parsedData ? (
                                <CodeBlock code={JSON.stringify(parsedData, null, 2)} />
                            ) : (
                                <p className="text-sm text-muted-foreground">Submit the form to see the parsed data structure.</p>
                            )}
                        </FeatureCard>

                        <FeatureCard infoCard title="How It Works">
                            <div className="space-y-3 text-sm text-muted-foreground">
                                <CodeBlock
                                    title="Nested Objects"
                                    code={`
                                        <input name="user.name" />
                                        <input name="user.email" />
                                        // Submits: { user: { name: ..., email: ... } }
                                    `}
                                />
                                <CodeBlock
                                    title="Array Fields"
                                    code={`
                                        <input name="tags[]" />
                                        <input name="tags[]" />
                                        // Submits: { tags: ["a", "b"] }
                                    `}
                                />
                                <CodeBlock
                                    title="Escaped Dots"
                                    code={`
                                        <input name="config\\.version" />
                                        // Submits: { "config.version": "1.0" }
                                    `}
                                />
                            </div>
                        </FeatureCard>
                    </div>
                </div>
            </div>
        </>
    );
}

DottedKeys.layout = () => ({
    breadcrumbs: [{ title: 'Forms' }, { title: 'Dotted Keys' }],
});
