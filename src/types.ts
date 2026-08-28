/**
 * Engagement Ceremony Invitation Data & Types
 */

export interface EventDetails {
  groomName: string;
  groomDegree: string;
  brideName: string;
  brideDegree: string;
  eventTitle: string;
  blessingText: string;
  dayOfWeek: string;
  dateFormatted: string;
  dateDay: string;
  dateMonth: string;
  dateYear: string;
  timeRange: string;
  venueName: string;
  venueTown: string;
  targetDateTime: string;
  mapsUrl: string;
  whatsappMessage: string;
}

export const EVENT_DATA: EventDetails = {
  groomName: "NITISH BALAJI",
  groomDegree: "MBA",
  brideName: "SWATHY",
  brideDegree: "B.A.",
  eventTitle: "ENGAGEMENT CEREMONY",
  blessingText: "WITH THE BLESSINGS OF OUR FAMILIES",
  dayOfWeek: "Sunday",
  dateFormatted: "13 September 2026",
  dateDay: "13",
  dateMonth: "SEPTEMBER",
  dateYear: "2026",
  timeRange: "10:45 AM – 11:45 AM",
  venueName: "EMCS Mandapam",
  venueTown: "Melatheru, Eraniel",
  targetDateTime: "2026-09-13T10:45:00",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=EMCS+Mandapam+Melatheru+Eraniel",
  whatsappMessage: `Hey! ❤️

You are warmly invited to our engagement ceremony on Sunday, 13 September 2026.

⏰ 10:45 AM – 11:45 AM
📍 EMCS Mandapam, Melatheru, Eraniel

We would love to celebrate this special day with you!

Your presence and blessings will make the occasion even more special. ❤️`,
};
