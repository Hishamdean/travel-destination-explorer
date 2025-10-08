import { createFileRoute } from "@tanstack/react-router";
import {
  getDestinationListOptions,
  getGoogleCalendarOptions,
} from "../../../features/dashboard/api/queries";
import { useSuspenseQuery } from "@tanstack/react-query";
import DestinationCard from "../../../features/dashboard/components/DestinationCard";
import { useCallback } from "react";
import GoogleCalendar from "../../../shared/components/GoogleCalendar";

export const Route = createFileRoute("/_authenticated/dashboard")({
  // NOTE: not necessary at all but just to mock if it is an actual api call, we can just prefetch here
  async loader({ context: { queryClient } }) {
    queryClient.prefetchQuery(getDestinationListOptions());
  },
  component: Dashboard,
});

function Dashboard(): React.JSX.Element {
  const navigate = Route.useNavigate();
  const { data: destinations } = useSuspenseQuery(getDestinationListOptions());
  const { data: googleCalendarUrl } = useSuspenseQuery(
    getGoogleCalendarOptions(),
  );

  const handleDestinationClick = useCallback(
    (destinationId: string) => {
      navigate({
        to: "/destination/$destinationId",
        params: { destinationId },
      });
    },
    [navigate],
  );

  const handleOnClickBack = () => {
    navigate({
      to: "/",
    });
  };

  return (
    <div className="h-screen flex flex-col md:flex-row overflow-hidden">
      {/* Left panel */}
      <div className="relative w-full md:w-1/2 flex flex-1 p-4 flex-col items-center justify-center">
        <div className="w-full flex justify-start mb-4">
          <button
            onClick={handleOnClickBack}
            className="bg-secondary-theme text-center border border-[#0b333f] rounded-full py-2 px-4 text-2xl font-bold"
          >
            Logout
          </button>
        </div>
        {/* NOTE: this is just placeholder, if this a full auth situation, then we would just read from users email directly */}
        {/* NOTE: hence why no data is reflected in the current calendar, as it is a dummy calendar */}
        <GoogleCalendar calendarUrl={googleCalendarUrl} />
      </div>
      {/* Right panel */}
      <div className="w-full md:w-1/2 overflow-y-auto no-scrollbar justify-center bg-main-theme items-center flex flex-2 md:flex-1 flex-col space-y-4 p-4">
        <div className="flex-1 overflow-y-auto no-scrollbar p-4">
          <div className="text-white text-center capitalize">
            <div className="grid py-4 grid-cols-1 gap-4 md:grid-cols-2 md:gap-2 lg:grid-cols-3 lg:gap-4">
              {destinations &&
                destinations.map((destination) => (
                  <DestinationCard
                    key={destination.id}
                    name={destination.name}
                    imageUrl={destination.image}
                    onClick={() => handleDestinationClick(destination.id)}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
