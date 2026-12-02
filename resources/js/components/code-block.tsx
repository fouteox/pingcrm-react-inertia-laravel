import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

/**
 * Retire l'indentation commune d'un extrait écrit en littéral de gabarit dans
 * le JSX, ainsi que ses lignes vides de début et de fin.
 */
export function dedent(raw: string): string {
    const lines = raw.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
    const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => line.match(/^(\s*)/)?.[1].length ?? 0));

    return lines.map((line) => line.slice(indent)).join('\n');
}

export function CodeBlock({ code, title, className }: { code: string; title?: string; className?: string }) {
    const { t } = useTranslation();
    const [copied, setCopied] = useState(false);
    const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
    const text = dedent(code);

    useEffect(() => () => clearTimeout(resetTimer.current), []);

    function copy() {
        void navigator.clipboard.writeText(text);
        setCopied(true);
        clearTimeout(resetTimer.current);
        resetTimer.current = setTimeout(() => setCopied(false), 2000);
    }

    return (
        <div
            className={cn(
                'group relative rounded-lg border border-black/10 bg-neutral-50 p-3 font-mono text-xs dark:border-white/10 dark:bg-neutral-900/80',
                className,
            )}
        >
            <button
                type="button"
                aria-label={t('Copy')}
                className="absolute top-2 right-2 rounded p-1 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-foreground focus-visible:opacity-100"
                onClick={copy}
            >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            </button>
            {title && <p className="font-semibold">{title}</p>}
            <pre className={cn('overflow-x-auto', title && 'mt-1')}>{text}</pre>
        </div>
    );
}
