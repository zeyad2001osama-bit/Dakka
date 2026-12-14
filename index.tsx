// نظام النصوص المركزي: كل نص في الواجهة بيتطلب من هنا، والقواميس في ملفات جانب بعض.
// عشان نضيف لغة سابعة: ملف قاموس جديد + سطر واحد في DICTS، ومفيش شاشة هتتلمس.
// مفتاح النص هو النص العربي نفسه، فلو الترجمة لسه ما جاتش بيرجع العربي (مفيش نص فاضي على الشاشة).
import React from 'react';
import { en } from './en';
import { es } from './es';
import { pt } from './pt';
import { fr } from './fr';
import { de } from './de';

export type Lang = 'ar' | 'en' | 'es' | 'pt' | 'fr' | 'de';

export type LangInfo = { id: Lang; name: string; flag: string; dir: 'rtl' | 'ltr' };

export const LANGS: LangInfo[] = [
    { id: 'ar', name: 'العربية', flag: '🇪🇬', dir: 'rtl' },
    { id: 'en', name: 'English', flag: '🇬🇧', dir: 'ltr' },
    { id: 'es', name: 'Español', flag: '🇪🇸', dir: 'ltr' },
    { id: 'pt', name: 'Português', flag: '🇵🇹', dir: 'ltr' },
    { id: 'fr', name: 'Français', flag: '🇫🇷', dir: 'ltr' },
    { id: 'de', name: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
];

export const DICTS: Record<Exclude<Lang, 'ar'>, Record<string, string>> = { en, es, pt, fr, de };

export function dirOf(lang: Lang): 'rtl' | 'ltr' {
    return lang === 'ar' ? 'rtl' : 'ltr';
}

export function translate(lang: Lang, key: string, params?: Record<string, string | number>) {
    const dict = lang === 'ar' ? null : DICTS[lang];
    let out = (dict && dict[key]) || key;
    if (params) {
        for (const name of Object.keys(params)) out = out.split('{' + name + '}').join(String(params[name]));
    }
    return out;
}

// نسخة بدون هوك: أي مكوّن يقدر ينادي t() من غير ما يضيف سطر هوك،
// واللغة الحالية بتتحدّث في LangProvider قبل ما الشاشات ترسم.
let current: Lang = 'ar';

export function t(key: string, params?: Record<string, string | number>) {
    return translate(current, key, params);
}

export type Translator = (key: string, params?: Record<string, string | number>) => string;

const LangContext = React.createContext<{ lang: Lang; setLang: (lang: Lang) => void; t: Translator }>({
    lang: 'ar',
    setLang: () => undefined,
    t: (key) => key,
});

export function LangProvider({ lang, setLang, children }: { lang: Lang; setLang: (lang: Lang) => void; children: React.ReactNode }) {
    const value = React.useMemo(() => ({
        lang,
        setLang,
        t: (key: string, params?: Record<string, string | number>) => translate(lang, key, params),
    }), [lang, setLang]);
    current = lang;
    return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useT(): Translator {
    return React.useContext(LangContext).t;
}

export function useLang() {
    return React.useContext(LangContext);
}
