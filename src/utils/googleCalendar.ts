import dayjs from "../lib/dayjs";

// NOTE: ideally would be fully integrated with users personal google account just
// to have access to all the details of the calendar to check free time and availability etc..
export const openGoogleCalendar = (params: {
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
}) => {
  const { title, description, location, startDate, endDate } = params;

  // NOTE: also to handle past dates to note be able to create events
  // but for the sake of this demo and with the current mock data, will
  // just leave it as is to showcase the idea here
  const formatDate = (date: string): string => {
    return dayjs(date).utc().format("YYYYMMDDTHHmmss[Z]");
  };

  const googleCalendarUrl = new URL(
    "https://calendar.google.com/calendar/render",
  );

  googleCalendarUrl.searchParams.set("action", "TEMPLATE");
  googleCalendarUrl.searchParams.set("text", title);
  googleCalendarUrl.searchParams.set("details", description);
  googleCalendarUrl.searchParams.set("location", location);
  googleCalendarUrl.searchParams.set(
    "dates",
    `${formatDate(startDate)}/${formatDate(endDate)}`,
  );

  window.open(googleCalendarUrl.toString(), "_blank");
};
