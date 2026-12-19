export const COUPLE = {
  groom: "Vimal",
  groomFull: "Vimal T.",
  bride: "Ancy",
  brideFull: "Ancy Selciya T.",
};

export const calData = {
  wedding: {
    key: "wedding",
    day: 18,
    other: 20,
    label: "Monday, 18 January",
    sub: "9:00 AM \u00b7 CSI St. John the Baptist Church",
    title: "Wedding Ceremony: Vimal & Ancy",
    start: "20270118T090000",
    end: "20270118T130000",
    location: "CSI St. John the Baptist Church, Kadatchapuram, Thoothukudi 628702",
    address: "CSI St. John the Baptist Church, Kadatchapuram, Thoothukudi \u2013 628 702",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=CSI+St+John+the+Baptist+Church+Kadatchapuram+Thoothukudi+628702",
    desc: "Join us in celebrating the holy matrimony of Vimal T. & Ancy Selciya T.",
    iso: "2027-01-18T09:00:00+05:30",
    countdownLabel: "Countdown to Holy Matrimony",
    file: "Vimal_Ancy_Wedding.ics",
  },
  reception: {
    key: "reception",
    day: 20,
    other: 18,
    label: "Wednesday, 20 January",
    sub: "6:30 PM \u00b7 CSI Christ Church, Virugambakkam, Chennai",
    title: "Wedding Reception: Vimal & Ancy",
    start: "20270120T183000",
    end: "20270120T220000",
    location: "CSI Christ Church, Virugambakkam, Chennai 600087",
    address: "CSI Christ Church, Virugambakkam, Chennai \u2013 600 087",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=CSI+Christ+Church+Virugambakkam+Chennai+600087",
    desc: "Celebrate the wedding reception of Vimal T. & Ancy Selciya T.",
    iso: "2027-01-20T18:30:00+05:30",
    countdownLabel: "Countdown to Wedding Reception",
    file: "Vimal_Ancy_Reception.ics",
  },
};

// January 1, 2027 is a Friday -> 5 leading empty cells (Sun-Thu)
export const LEADING_EMPTY_DAYS = 5;
export const DAYS_IN_MONTH = 31;
export const DOWS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function buildGoogleCalUrl(ev) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title,
    dates: `${ev.start}/${ev.end}`,
    ctz: "Asia/Kolkata",
    location: ev.location,
    details: ev.desc,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildICS(ev) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//VimalAndAncy//ChristianWedding//EN",
    "BEGIN:VEVENT",
    "DTSTART;TZID=Asia/Kolkata:" + ev.start,
    "DTEND;TZID=Asia/Kolkata:" + ev.end,
    "SUMMARY:" + ev.title,
    "LOCATION:" + ev.location,
    "DESCRIPTION:" + ev.desc,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadICS(ev) {
  const ics = buildICS(ev);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  a.download = ev.file;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
