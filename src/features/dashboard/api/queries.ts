import { queryOptions } from "@tanstack/react-query";
import { Destination } from "../types";
import { destinations } from "../../../shared/api/mockData";

// NOTE: TO ADD API CLIENT IF NEEDED
export function getDestinationListOptions() {
  return queryOptions({
    queryKey: ["destinations-list"],
    queryFn() {
      // NOTE: returns mock data, to type it later
      const response: Destination[] = destinations;

      return response;
    },
  });
}

export function getGoogleCalendarOptions() {
  return queryOptions({
    queryKey: ["your-email"],
    queryFn() {
      const url =
        "https://calendar.google.com/calendar/embed?src=youremail%40gmail.com&ctz=Asia%2FKuala_Lumpur";

      return url;
    },
  });
}
