import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import ar from './locales/ar.json'

const getBrowserLang = () => {
    if (typeof navigator !== 'undefined') {
        return navigator.language.startsWith('ar') ? 'ar' : 'en'
    }
    return 'en'
}

const currentLang = localStorage.getItem('lang') || getBrowserLang()

export const i18n = createI18n({
    legacy: false, // Use Composition API
    locale: currentLang,
    fallbackLocale: 'en',
    messages: {
        en,
        ar
    }
})
