import { createFileRoute } from "@tanstack/react-router";
import { getDestinationListOptions } from "../../../features/dashboard/api/queries";
import { useSuspenseQuery } from "@tanstack/react-query";
import DestinationCard from "../../../features/dashboard/components/DestinationCard";
import { useCallback } from "react";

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

  const handleDestinationClick = useCallback(
    (destinationId: string) => {
      navigate({
        to: "/destination/$destinationId",
        params: { destinationId },
      });
    },
    [navigate],
  );

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <div className="h-screen flex">
        {/* Left panel */}
        <div className="w-full flex md:w-1/2 p-4 flex-col items-center justify-center">
          {/* NOTE: Potentially to add google calendar here directly */}
          <div className="text-6xl text-center uppercase">
            Google calendar to be added here
          </div>
        </div>
        {/* Right panel */}
        <div className="w-full overflow-y-auto md:w-1/2 justify-center bg-main-theme items-center flex flex-col space-y-4 p-4">
          <div className="flex-1 overflow-y-auto p-4">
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
    </div>
  );
}
