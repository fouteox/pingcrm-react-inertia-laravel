import type { InertiaFormProps } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { InputField } from '@/components/resource-form-fields';

export type OrganizationFormData = {
    name: string;
    email: string;
    phone: string;
};

export function OrganizationFormFields({ form }: { form: InertiaFormProps<OrganizationFormData> }) {
    const { t } = useTranslation();
    const { data, errors, processing, setData } = form;

    return (
        <>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <InputField
                    id="name"
                    label={t('Name')}
                    autoComplete="organization"
                    value={data.name}
                    onChange={(event) => setData('name', event.target.value)}
                    error={errors.name}
                    required
                    maxLength={100}
                    disabled={processing}
                />
                <InputField
                    id="email"
                    label={t('Email')}
                    type="email"
                    autoComplete="email"
                    value={data.email}
                    onChange={(event) => setData('email', event.target.value)}
                    error={errors.email}
                    maxLength={50}
                    disabled={processing}
                />
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <InputField
                    id="phone"
                    label={t('Phone')}
                    type="tel"
                    autoComplete="tel"
                    value={data.phone}
                    onChange={(event) => setData('phone', event.target.value)}
                    error={errors.phone}
                    maxLength={50}
                    disabled={processing}
                />
            </div>
        </>
    );
}
