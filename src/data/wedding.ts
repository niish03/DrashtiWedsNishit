export interface Venue {
  id: string;
  name: string;
  nameGu: string;
  address: string;
  addressGu: string;
  city: 'Ahmedabad' | 'Unjha';
  mapUrl: string;
  query: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  nameGu: string;
  dayIndex: 0 | 1;
  time: string;
  timeGu: string;
  /** ISO start in IST */
  start: string;
  durationMinutes: number;
  venueId: string;
  attire: string;
  attireGu: string;
  blurb: string;
  blurbGu: string;
  /** icon shown in the sticky event stack */
  icon: 'mandap' | 'haldi' | 'bhojan' | 'jaan' | 'hast';
}

export interface WeddingDay {
  dateLabel: string;
  dateGu: string;
  weekday: string;
  weekdayGu: string;
  tithiGu: string;
  city: string;
  cityGu: string;
}

const mapsEmbed = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

export const couple = {
  groom: 'Nishit',
  bride: 'Drashti',
  groomGu: 'ચિ. નિશિત',
  brideGu: 'ચિ. દ્રષ્ટિ',
  groomGuName: 'નિશિત',
  brideGuName: 'દ્રષ્ટિ',
  groomDegree: 'B. Tech. IT, MBA',
  brideDegree: 'B. Tech. IT',
  weddingDateLabel: 'Tuesday, 26 January 2027',
  weddingDateGu: 'તા. 26-1-2027, મંગળવાર',
  /** The invitation gives the date but not the exact wedding time. */
  weddingStart: '2027-01-26T18:00:00+05:30',
  weddingStartTimeMissing: false,
};

export const families = {
  groom: {
    village: '',
    villageEn: '',
    parentsGu: 'અ.સૌ. પટેલ નિર્મલાબેન તથા શ્રી નરેન્દ્રભાઈ પોપટભાઈ મેથાણીયા',
    parentsEn: 'Smt. Patel Nirmalaben & Shri Narendrakumar Popatbhai Methaniya',
  },
  bride: {
    village: 'ગામ ઊંઝા',
    villageEn: 'Unjha',
    parentsGu: 'અ.સૌ. પટેલ જીજ્ઞાબેન તથા શ્રી નિતીનભાઈ જયંતિભાઈ મોખાત',
    parentsEn: 'Smt. Patel Jignaben & Shri Nitinbhai Jayantibhai Mokhat',
  },
};

export const invocations = [
  '॥ શ્રી ગણેશાય નમઃ ॥',
  '॥ શ્રી ઉમિયા માતાય નમઃ ॥',
  '॥ શ્રી સ્વામિનારાયણ નમઃ ॥',
  '॥ શ્રી બહુચર માતાય નમઃ ॥',
  '॥ શ્રી હનુમંતેય નમઃ ॥',
];

export const invitationGu = [
  'સ્નેહી શ્રી,',
  'શ્રી સ્વામિનારાયણ ભગવાનની અસીમ કૃપાથી',
  'અ.સૌ. પટેલ જીજ્ઞાબેન તથા શ્રી નિતીનભાઈ જયંતિભાઈ મોખાતની સુપુત્રી',
  'ચિ. દ્રષ્ટિ',
  'ચિ. નિશિત',
  'અ.સૌ. પટેલ નિર્મલાબેન તથા શ્રી નરેન્દ્રભાઈ પોપટભાઈ મેથાણીયા ના સુપુત્ર સાથે સંવત ૨૦૮૩ ના પોષ વદ-૫ ને તા. ૨૬-૦૧-૨૦૨૭, મંગળવાર ના રોજ નિરધાર્યા છે.',
  'તો આ શુભ પ્રસંગે નવદંપતિને આશીર્વાદ આપવા પધારી શોભામાં અભિવૃધ્ધિ કરશો.',
];

/** Same structure as `invitationGu`: salutation, opening, bride intro, bride, groom, groom intro, closing. */
export const invitationEn = [
  'Dear',
  'By the boundless grace of Shree Swaminarayan Bhagwan',
  'Daughter of Smt. Patel Jignaben & Shri Nitinbhai Jayantibhai Mokhat',
  'Drashti',
  'Nishit',
  'son of Smt. Patel Nirmalaben & Shri Narendrakumar Popatbhai Methaniya, is joined on Tuesday, 26 January 2027 (Samvat 2083, Posh Vad 5).',
  'Please grace this auspicious occasion with your presence and bless the newly-weds.',
];

export interface Bilingual {
  gu: string;
  en: string;
}

export const firms: Bilingual[] = [
  { gu: 'પટેલ નિતીનભાઈ ધીરભાઈ એન્ડ કંપની', en: 'Patel Nitinbhai Dhirbhai & Company' },
  { gu: 'નિરજ ટ્રેડીંગ કંપની', en: 'Niraj Trading Company' },
];

export const nimantrak = {
  titleGu: 'નિમંત્રક',
  titleEn: 'Hosts',
  names: [
    { gu: 'શ્રી નિતીનભાઈ જયંતિભાઈ પટેલ', en: 'Shri Nitinbhai Jayantibhai Patel' },
    { gu: 'અ.સૌ. જીજ્ઞાબેન નિતીનભાઈ પટેલ', en: 'Smt. Jignaben Nitinbhai Patel' },
  ] as Bilingual[],
  addressGu: '૧૮, સુરજનગર સોસાયટી, તપોવન સોસાયટી સામે, ઊંઝા.',
  addressEn: '18, Surajnagar Society, Opposite Tapovan Society, Unjha.',
  phoneDisplay: '9879460820, 9925330125',
  phoneNumbers: ['9879460820', '9925330125'],
  closingGu: 'સ્નેહાધીન',
  closingEn: 'With affection',
};

export const whatsappNumber = '919879460820';

export const venues: Venue[] = [
  {
    id: 'home',
    name: '18, Surajnagar Society',
    nameGu: '૧૮, સુરજનગર સોસાયટી',
    address: 'Opposite Tapovan Society, Unjha',
    addressGu: 'તપોવન સોસાયટી સામે, ઊંઝા',
    city: 'Unjha',
    mapUrl: 'https://maps.app.goo.gl/7PEarxmGeNqCfmd56',
    query: '18, Surajnagar Society, Unjha',
  },
  {
    id: 'namen',
    name: 'Namen Mataji Party Plot',
    nameGu: 'નમેણ માતાજી પાર્ટી પ્લોટ',
    address: 'Kamli Road, Unjha',
    addressGu: 'કામલી રોડ, ઊંઝા',
    city: 'Unjha',
    mapUrl: 'https://maps.app.goo.gl/RQ4oNDkBMZbBRDp76',
    query: 'Namen Mataji Party Plot, Kamli Road, Unjha',
  },
];

export const venueById = (id: string) => venues.find((v) => v.id === id)!;
export const venueEmbed = (v: Venue) => mapsEmbed(v.query);
export const venueLink = (v: Venue) => v.mapUrl;

export const days: WeddingDay[] = [
  {
    dateLabel: '25 January 2027',
    dateGu: 'તા. 25-1-2027',
    weekday: 'Monday',
    weekdayGu: 'સોમવાર',
    tithiGu: 'સંવત 2083 પોષ વદ-4',
    city: 'Unjha',
    cityGu: 'ઊંઝા',
  },
  {
    dateLabel: '26 January 2027',
    dateGu: 'તા. 26-1-2027',
    weekday: 'Tuesday',
    weekdayGu: 'મંગળવાર',
    tithiGu: 'સંવત 2083 પોષ વદ-5',
    city: 'Unjha',
    cityGu: 'ઊંઝા',
  },
];

export const events: WeddingEvent[] = [
  {
    id: 'mandap',
    name: 'Ganesh Sthapana',
    nameGu: 'ગણેશ સ્થાપना',
    dayIndex: 0,
    time: '7:00 AM',
    timeGu: 'સવારે 7-00 કલાકે',
    start: '2027-01-25T07:00:00+05:30',
    durationMinutes: 60,
    venueId: 'namen',
    attire: 'Traditional festive wear',
    attireGu: 'પરંપરાગત ઉત્સવી વસ્ત્રો',
    blurb: 'The auspicious Ganesh Sthapana begins the wedding festivities.',
    blurbGu: 'શુભ લગ્ન પ્રસંગની શુભ શરૂઆત ગણેશ સ્થાપનાથી.',
    icon: 'mandap',
  },
  {
    id: 'bhojan',
    name: 'Bhojan Samarambh',
    nameGu: 'ભોજન સમારંભ',
    dayIndex: 0,
    time: '11:30 AM',
    timeGu: 'સવારે 11-30 કલાકે',
    start: '2027-01-25T11:30:00+05:30',
    durationMinutes: 120,
    venueId: 'namen',
    attire: 'Festive wear',
    attireGu: 'ઉત્સવી વસ્ત્રો',
    blurb: 'A shared meal with family and loved ones.',
    blurbGu: 'પરિવાર અને સ્નેહીઓ સાથે ભોજન.',
    icon: 'bhojan',
  },
  {
    id: 'jaan',
    name: 'Jaan Agaman',
    nameGu: 'જાન આગમન',
    dayIndex: 1,
    time: '6:00 PM',
    timeGu: 'સાંજે 6-00 કલાકે',
    start: '2027-01-26T18:00:00+05:30',
    durationMinutes: 90,
    venueId: 'namen',
    attire: 'Traditional festive wear',
    attireGu: 'પરંપરાગત ઉત્સવી વસ્ત્રો',
    blurb: 'The wedding procession arrives for the auspicious ceremonies.',
    blurbGu: 'શુભ પ્રસંગ માટે જાન આવશે.',
    icon: 'jaan',
  },
  {
    id: 'hast',
    name: 'Hast Melap',
    nameGu: 'હસ્ત મેળાપ',
    dayIndex: 1,
    time: '7:30 PM',
    timeGu: 'સાંજે 7-30 કલાકે',
    start: '2027-01-26T19:30:00+05:30',
    durationMinutes: 180,
    venueId: 'namen',
    attire: 'Grand traditional wear',
    attireGu: 'ભવ્ય પરંપરાગત વસ્ત્રો',
    blurb: 'Drashti and Nishit join hands in the sacred wedding ceremony.',
    blurbGu: 'દ્રષ્ટિ અને નિશિત હસ્ત મેળાપ કરી પવિત્ર બંધનમાં જોડાશે.',
    icon: 'hast',
  },
  {
    id: 'kanyasidai',
    name: 'Kanya Vidai',
    nameGu: 'કન્યા વિદાય',
    dayIndex: 1,
    time: '10:30 PM',
    timeGu: 'રાત્રે 10-30 કલાકે',
    start: '2027-01-26T22:30:00+05:30',
    durationMinutes: 60,
    venueId: 'namen',
    attire: 'Traditional farewell attire',
    attireGu: 'પરંપરાગત বিদાય વસ્ત્રો',
    blurb: 'The bride’s farewell ceremony.',
    blurbGu: 'કન્યાની विदાયની સંભાવना.',
    icon: 'hast',
  },
  {
    id: 'bhojan2',
    name: 'Bhojan Samarambh',
    nameGu: 'ભોજન સમારંભ',
    dayIndex: 1,
    time: '7:30 PM',
    timeGu: 'સાંજે 7-30 કલાકે',
    start: '2027-01-26T19:30:00+05:30',
    durationMinutes: 120,
    venueId: 'namen',
    attire: 'Festive wear',
    attireGu: 'ઉત્સવી વસ્ત્રો',
    blurb: 'A shared wedding meal with family and loved ones.',
    blurbGu: 'પરિવાર અને સ્નેહીઓ સાથે લગ્નભોજન.',
    icon: 'bhojan',
  },
];

export const gallery = [
  { src: '/gallery/1.png', alt: 'Nishit', h: 'tall' },
  { src: '/gallery/2.png', alt: 'Engagement memories', h: 'short' },
  { src: '/gallery/3.png', alt: 'Family moments', h: 'mid' },
  { src: '/gallery/8.png', alt: 'Drashti', h: 'tall' },
] as const;

export const loveStory = {
  en: 'It all began on the lawns of CHARUSAT, What started as a simple friendship blossomed into seven beautiful years of love, laughter and countless memories. From Ahmedabad’s lively pols to the sacred lanes of Unjha, two families, two hearts and one timeless story came together. With the blessings of Maa Umiya and our elders, Nishit and Drashti are ready to begin their forever.',
  gu: 'ચારુસેટની લીલીછમ લોન પર, શરૂ થઈ હતી એક નાનકડી ઓળખાણ... મિત્રતાથી શરૂ થયેલી આ સફર, સાત વર્ષના પ્રેમ, હાસ્ય અને અણમોલ યાદોમાં ખીલી ઊઠી. અમદાવાદની જીવંત પોળોથી લઈને ઊંઝાની પવિત્ર ગલીઓ સુધી, બે પરિવાર, બે હૈયાં અને એક અવિસ્મરણીય પ્રેમકહાની એક થઈ. મા ઉમિયા અને વડીલોના આશીર્વાદ સાથે, નિશિત અને દ્રષ્ટિ હવે જીવનભરની સંગાથની નવી સફર શરૂ કરવા જઈ રહ્યાં છે.',
};
