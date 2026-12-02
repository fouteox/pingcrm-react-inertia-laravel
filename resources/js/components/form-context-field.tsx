import { useFormContext } from '@inertiajs/react';
import { InputError } from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { usePageTranslation } from '@/hooks/use-page-translation';
import fr from './form-context-field.fr';

type FormContextFieldProps = {
    name: string;
    label: string;
    type?: string;
    placeholder?: string;
};

export function FormContextField({ name, label, type = 'text', placeholder }: FormContextFieldProps) {
    const { t } = usePageTranslation(fr);
    const form = useFormContext();

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <Label htmlFor={`ctx-${name}`}>{label}</Label>
                {form?.touched(name) && <span className="text-xs text-muted-foreground">{t('touched')}</span>}
            </div>
            <Input id={`ctx-${name}`} name={name} type={type} placeholder={placeholder} onBlur={() => form?.validate(name)} />
            <InputError message={form?.errors[name]} />
        </div>
    );
}
