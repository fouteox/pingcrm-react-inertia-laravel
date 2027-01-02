import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { echo } from '@inertiajs/react/echo';
import { configureEcho } from '@laravel/echo-react';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { I18nextProvider } from 'react-i18next';
import FlashMessages from '@/components/flash-messages';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import { initI18n } from './i18n';

const appName = import.meta.env.VITE_APP_NAME || 'Ping CRM';

void createInertiaApp({
    // Les props en direct se rafraîchissent par Reverb, sur l'instance Echo
    // configurée dans setup(). Le rendu serveur n'ouvre pas de connexion.
    live: import.meta.env.SSR ? undefined : echo(),
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        if (name === 'error') {
            return null;
        }

        if (name.startsWith('auth/')) {
            return AuthLayout;
        }

        return AppLayout;
    },
    setup: ({ el, App, props }) => {
        if (import.meta.env.SSR) {
            configureEcho({ broadcaster: 'null' });
        } else {
            const reverb = props.initialPage.props.reverb;

            configureEcho({
                broadcaster: 'reverb',
                key: reverb.key,
                wsHost: reverb.host,
                wsPort: reverb.port,
                wssPort: reverb.port,
                forceTLS: reverb.scheme === 'https',
                enabledTransports: ['ws', 'wss'],
            });
        }

        const locale = props.initialPage.props.locale;
        const translations = props.initialPage.props.translations;
        // PHP envoie un tableau vide sous la forme `[]`, jamais `{}`.
        const i18nInstance = initI18n(locale, translations && !Array.isArray(translations) ? translations : {});

        const appElement = (
            <StrictMode>
                <I18nextProvider i18n={i18nInstance}>
                    <App {...props} />
                    <FlashMessages />
                </I18nextProvider>
            </StrictMode>
        );

        if (import.meta.env.SSR || el === null) {
            return appElement;
        }

        if (el.hasAttribute('data-server-rendered')) {
            hydrateRoot(el, appElement);
        } else {
            createRoot(el).render(appElement);
        }
    },
    progress: {
        color: '#4B5563',
    },
});

initializeTheme();
