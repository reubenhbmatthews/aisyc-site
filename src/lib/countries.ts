import { LANGS, type Lang } from './i18n';

// The 193 members of the United Nations, plus Kosovo, Palestine, Taiwan and Vatican City.
const CODES =
  'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VE VN YE ZM ZW XK PS TW VA'.split(
    ' ',
  );

const PALESTINE: Record<Lang, string> = { en: 'Palestine', es: 'Palestina', zh: '巴勒斯坦', ar: 'فلسطين', fr: 'Palestine', pt: 'Palestina' };

/** Every country, named and sorted in the reader's language. */
export function countries(lang: Lang) {
  const names = new Intl.DisplayNames(LANGS[lang].locale, { type: 'region' });
  const list = CODES.map((code) => ({ code, name: code === 'PS' ? PALESTINE[lang] : (names.of(code) ?? code) }));
  return list.sort((a, b) => a.name.localeCompare(b.name, LANGS[lang].locale));
}
