import type { SharedData } from './';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: SharedData;
        flashDataType: {
            success?: string;
            error?: string;
            // Clés des pages d'exemple reprises de la démo Inertia v3.
            message?: string;
            type?: 'success' | 'error' | 'warning';
            [key: string]: unknown;
        };
    }
}
