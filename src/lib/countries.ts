import { LANGS, type Lang } from './i18n';

// The 193 members of the United Nations, plus Kosovo, Palestine, Taiwan and Vatican City.
const CODES =
  'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VE VN YE ZM ZW XK PS TW VA'.split(
    ' ',
  );

const PALESTINE: Record<Lang, string> = { en: 'Palestine', es: 'Palestina', zh: '巴勒斯坦', ar: 'فلسطين', fr: 'Palestine', pt: 'Palestina' };

const nameIn = (lang: Lang) => {
  const names = new Intl.DisplayNames(LANGS[lang].locale, { type: 'region' });
  return (code: string) => (code === 'PS' ? PALESTINE[lang] : (names.of(code) ?? code));
};

// How a country reads inside a sentence: "We call on the Netherlands", "Nous appelons le Brésil".
const set = (codes: string) => new Set(codes.split(' '));
const THE = set('BS CF KM DO GM MH MV NL PH SB AE GB US');
const FR_NONE = set('AD AG BH CU CY DJ HT IL KI KN LC MC MG MT MU NR OM SG SM ST TO TT TV TW VC');
const FR_PLURAL = set('AE BS FJ KM MH MV NL PH PW SB SC US WS');
const FR_FEMININE = set('BB BE BG BO BA BY CF CH CI CN CO CZ DM DO FI FR GD GE GM GN GQ GR GW HR HU JM JO KP KR LT LV LY MD MK MN MR MY FM NA NO NZ PG PL PS RO RS RU SE SI SK SL SO SY TH TN TR TZ ZM');
const PT_NONE = set('AD AG AO BB BD BN BW BZ CM CU CV CY DJ DM FJ GD GH HN IL KI KN LC LI LU MA MC ME MG MM MT MU MZ NR OM PT PW RW SG SM ST SV SZ TL TO TT TV TW UG VC VU WS');
const PT_FEMININE = set('AL AM AR AT AU BA BE BG BO BY CF CH CI CN CO CR CZ DE DK DO DZ EE ER ES ET FI FM FR GE GM GN GQ GR GT GW GY HR HU ID IE IN IS IT JM JO KP KR LR LT LV LY MD MK MN MR MY NA NG NI NO NZ PG PL PS RO RS RU SA SE SI SK SL SO SY TH TN TR TZ UA VA VE ZA ZM');
const PT_PLURAL: Record<string, string> = { AE: 'os', NL: 'os', US: 'os', BS: 'as', KM: 'as', MH: 'as', MV: 'as', PH: 'as', SB: 'as', SC: 'as' };
const ES_ARTICLE: Record<string, string> = { AE: 'los', BS: 'las', CF: 'la', DO: 'la', IN: 'la', MH: 'las', NL: 'los', SB: 'las', VA: 'la' };
const SPECIAL: Partial<Record<Lang, Record<string, string>>> = {
  en: { CG: 'the Republic of the Congo', CD: 'the Democratic Republic of the Congo' },
  es: { CG: 'la República del Congo', CD: 'la República Democrática del Congo', CI: 'Costa de Marfil' },
  ar: { CG: 'جمهورية الكونغو', CD: 'جمهورية الكونغو الديمقراطية' },
  fr: { CG: 'la République du Congo', CD: 'la République démocratique du Congo' },
  pt: { CG: 'a República do Congo', CD: 'a República Democrática do Congo' },
};

function inSentence(code: string, name: string, lang: Lang): string {
  const special = SPECIAL[lang]?.[code];
  if (special) return special;
  const plain = name.replace(/ \(.*\)$/, '').replace(' & ', ' and ');
  if (lang === 'en') return THE.has(code) ? `the ${plain}` : plain;
  if (lang === 'es') return ES_ARTICLE[code] ? `${ES_ARTICLE[code]} ${plain}` : plain;
  if (lang === 'fr') {
    if (FR_NONE.has(code)) return plain;
    if (FR_PLURAL.has(code)) return `les ${plain}`;
    if (/^[AEIOUÉÎ]/.test(plain)) return `l’${plain}`;
    return `${FR_FEMININE.has(code) ? 'la' : 'le'} ${plain}`;
  }
  if (lang === 'pt') {
    if (PT_NONE.has(code)) return plain;
    return `${PT_PLURAL[code] ?? (PT_FEMININE.has(code) ? 'a' : 'o')} ${plain}`;
  }
  return plain;
}

/**
 * Every country, named and sorted in the reader's language.
 * `english` is what gets saved with a form, so all entries read the same.
 */
export function countries(lang: Lang) {
  const local = nameIn(lang);
  const english = nameIn('en');
  return CODES.map((code) => ({ code, name: local(code), english: english(code), phrase: inSentence(code, local(code), lang) })).sort((a, b) =>
    a.name.localeCompare(b.name, LANGS[lang].locale),
  );
}
