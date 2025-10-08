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
