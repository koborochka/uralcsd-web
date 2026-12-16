import { METRIKA_ID } from 'consts';
import { useEffect } from 'react';

declare global {
    interface Window {
        ym: ((...args: any[]) => void) | undefined;
    }
}

export const YandexMetrika = () => {
    useEffect(() => {
        if (window.ym) return;

        (function (
            m: any,
            e: Document,
            t: string,
            r: string,
            i: string,
        ) {
            m[i] =
                m[i] ||
                function (...args: any[]) {
                    (m[i].a = m[i].a || []).push(args);
                };

            m[i].l = Date.now();

            const script = e.createElement(t) as HTMLScriptElement;
            const firstScript = e.getElementsByTagName(t)[0];

            script.async = true;
            script.src = r;

            firstScript?.parentNode?.insertBefore(script, firstScript);
        })(
            window,
            document,
            'script',
            'https://mc.yandex.ru/metrika/tag.js',
            'ym',
        );

        const ym = window.ym as ((...args: any[]) => void) | undefined;

        if (typeof ym === 'function') {
            ym(METRIKA_ID, 'init', {
                defer: true,
                webvisor: true,
                clickmap: true,
                trackLinks: true,
                accurateTrackBounce: true,
            });
        }
    }, []);

    return null;
};