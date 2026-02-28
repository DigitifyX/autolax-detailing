export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface PostcodeSchedule { postcode: string; }

// AutoLux covers a wide area (portfolio demo - fictional)
export const postcodeSchedules: PostcodeSchedule[] = [
  'SW1','SW2','SW3','SW4','SW5','SW6','SW7','SW8','SW9','SW10','SW11','SW12',
  'SE1','SE2','SE3','SE4','SE5','SE6','SE7','SE8','SE9','SE10','SE11','SE12','SE13',
  'W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12','W13','W14',
  'E1','E2','E3','E4','E5','E6','E7','E8','E9','E10','E11','E12','E13','E14',
  'N1','N2','N3','N4','N5','N6','N7','N8','N9','N10','N11','N12','N13','N14',
  'NW1','NW2','NW3','NW4','NW5','NW6','NW7','NW8','NW9','NW10','NW11',
  'EC1','EC2','EC3','EC4','WC1','WC2',
  'CR0','CR2','CR3','CR4','CR5','CR6','CR7','CR8',
  'KT1','KT2','KT3','KT4','KT5','KT6','KT7','KT8','KT9',
  'TW1','TW2','TW3','TW4','TW5','TW7','TW8','TW9','TW10','TW11','TW12','TW13',
  'BR1','BR2','BR3','BR4','BR5','BR6','BR7',
  'DA1','DA5','DA6','DA7','DA14','DA15','DA16','DA17','DA18',
  'SM1','SM2','SM3','SM4','SM5','SM6','SM7',
  'HA0','HA1','HA2','HA3','HA4','HA5','HA6','HA7','HA8','HA9',
  'UB1','UB2','UB3','UB4','UB5','UB6','UB7','UB8','UB9','UB10',
  'EN1','EN2','EN3','EN4','EN5',
  'IG1','IG2','IG3','IG4','IG5','IG6','IG7','IG8','IG9','IG10','IG11',
  'RM1','RM2','RM3','RM4','RM5','RM6','RM7','RM8','RM9','RM10','RM11','RM12','RM13',
].map(p => ({ postcode: p }));

export function isPostcodeCovered(postcode: string): boolean {
  const area = postcode.split(' ')[0].toUpperCase();
  let matches = postcodeSchedules.filter(s => area === s.postcode);
  if (matches.length === 0) {
    const potential = postcodeSchedules.filter(s => area.startsWith(s.postcode));
    if (potential.length > 0) {
      matches = [potential.reduce((a, b) => b.postcode.length > a.postcode.length ? b : a)];
    }
  }
  return matches.length > 0;
}

export function getTimeSlots(): string[] {
  return [
    '08:00 - 09:00', '09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00',
    '12:00 - 13:00', '13:00 - 14:00', '14:00 - 15:00', '15:00 - 16:00',
    '16:00 - 17:00', '17:00 - 18:00',
  ];
}

export function getAvailableDates(weeksAhead: number = 4): Date[] {
  const dates: Date[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  // Skip today, start from tomorrow, exclude Sundays
  for (let i = 1; i <= weeksAhead * 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() !== 0) dates.push(d); // no Sundays
  }
  return dates;
}

export function getAllCoveredPostcodes(): string[] {
  return postcodeSchedules.map(s => s.postcode);
}
