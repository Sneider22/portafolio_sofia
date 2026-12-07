import React from 'react';
import { useLang, useT } from '../i18n';

const LANGS = ['es', 'en'];

// Selector de idioma ES / EN. Toma el color del menú, así se lee igual
// sobre la foto de la portada que sobre el fondo claro u oscuro.
export const LangSwitch = ({ className = '' }) => {
  const { lang, setLang } = useLang();
  const t = useT();

  return (
    <div role="radiogroup" aria-label={t.language} className={`flex items-center ${className}`}>
      {LANGS.map((l, i) => (
        <React.Fragment key={l}>
          {i > 0 && <span aria-hidden="true" className="opacity-40">/</span>}
          <button
            type="button"
            role="radio"
            aria-checked={lang === l}
            onClick={() => setLang(l)}
            className={`hover-target relative flex h-11 min-w-9 items-center justify-center text-[12px] font-semibold uppercase tracking-[0.14em] transition-opacity duration-300 ${
              lang === l ? 'opacity-100' : 'opacity-50 hover:opacity-90'
            }`}
          >
            {l}
            {lang === l && <span className="absolute bottom-2.5 left-1/2 h-[2px] w-3 -translate-x-1/2 bg-accent" />}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};

export default LangSwitch;
