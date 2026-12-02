import type { ComponentProps } from 'react';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface InputFieldProps extends ComponentProps<typeof Input> {
    id: string;
    label: string;
    error?: string;
}

export function InputField({ id, label, error, ...props }: InputFieldProps) {
    return (
        <Field data-invalid={!!error || undefined}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Input {...props} id={id} aria-invalid={!!error || undefined} aria-describedby={error ? `${id}-error` : undefined} />
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

interface SelectFieldProps {
    id: string;
    label: string;
    error?: string;
    value: string;
    onValueChange: (value: string) => void;
    items: { value: string; label: string }[];
    disabled?: boolean;
}

export function SelectField({ id, label, error, value, onValueChange, items, disabled }: SelectFieldProps) {
    return (
        <Field data-invalid={!!error || undefined}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Select name={id} items={items} value={value} onValueChange={(next) => onValueChange(next ?? '')} disabled={disabled}>
                <SelectTrigger id={id} className="w-full" aria-invalid={!!error || undefined} aria-describedby={error ? `${id}-error` : undefined}>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}
