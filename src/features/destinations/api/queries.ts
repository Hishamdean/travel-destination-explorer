import { queryOptions } from "@tanstack/react-query";
import { destinations } from "../../../shared/api/mockData";

export function getDestinationOptions(destinationId: string) {
  return queryOptions({
    queryKey: [destinationId],
    queryFn() {
      const destination = destinations.find((d) => d.id === destinationId);

      return destination;
    },
  });
}
