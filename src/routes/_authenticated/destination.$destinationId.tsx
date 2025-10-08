import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { destinations } from "../../shared/api/mockData";
import dayjs from "../../lib/dayjs";
import { openGoogleCalendar } from "../../utils/googleCalendar";
import { defaultImage } from "../../features/dashboard/components/DestinationCard";

export const Route = createFileRoute(
  "/_authenticated/destination/$destinationId",
)({
  component: DestinationDetail,
});

function DestinationDetail(): React.JSX.Element {
  const { destinationId } = Route.useParams();
  const navigate = Route.useNavigate();

  // NOTE: to mock a details api when needing to call real data
  const destination = destinations.find((d) => d.id === destinationId);
  const [imageSrc, setImageSrc] = useState<string | undefined>(
    destination?.image,
  );

  const handleAddToGoogleCalendar = useCallback(
    (travelDate: string) => {
      if (!destination) return;

      // NOTE: Just setting a time here: 9am - 5pm
      const startDate = dayjs(travelDate).hour(9).minute(0).second(0);
      const endDate = dayjs(travelDate).hour(17).minute(0).second(0);

      // NOTE: call the google util function here
      openGoogleCalendar({
        title: `Visit ${destination.name}`,
        description: `${destination.description}\n\nLocation: Lat ${destination.location.latitude}, Long ${destination.location.longitude}`,
        location: destination.name,
        startDate: startDate.format("YYYY-MM-DD HH:mm:ss"),
        endDate: endDate.format("YYYY-MM-DD HH:mm:ss"),
      });
    },
    [destination],
  );

  const handleOnClickBack = () => {
    navigate({
      to: "/dashboard",
    });
  };

  const handleImageError = () => {
    setImageSrc(defaultImage);
  };

  if (!destination) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Destination Not Found</h1>
          <button
            onClick={() => navigate({ to: "/dashboard" })}
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left panel */}
        <div className="w-full md:w-1/2 p-4 flex flex-col items-center justify-center bg-white">
          <img
            src={imageSrc}
            alt={destination.name}
            className="w-full max-w-2xl h-64 md:h-full object-cover rounded-lg"
            onError={handleImageError}
          />
        </div>

        {/* Right panel */}
        <div className="w-full md:w-1/2 bg-main-theme flex flex-col p-4">
          <div className="flex flex-row-reverse mb-4">
            <button
              onClick={handleOnClickBack}
              className="text-gray-600 hover:text-gray-900 text-2xl font-bold"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                {destination.name}
              </h1>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                {destination.description}
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm space-y-2">
              <h2 className="text-lg font-semibold mb-3">Location Details</h2>
              <div className="text-sm md:text-base text-gray-600 space-y-1">
                <p className="flex items-center">
                  <span className="font-medium mr-2">Latitude:</span>
                  {destination.location.latitude}
                </p>
                <p className="flex items-center">
                  <span className="font-medium mr-2">Longitude:</span>
                  {destination.location.longitude}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">
                Suggested Travel Dates
              </h2>
              <div className="flex flex-wrap gap-2">
                {destination.suggestedTravelDates.map((date, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-white rounded-lg p-3 transition-colors space-x-2"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-secondary-theme rounded-full" />
                      <span className="font-medium">
                        {dayjs(date).format("MMMM D, YYYY")}
                      </span>
                    </div>

                    <button
                      onClick={() => handleAddToGoogleCalendar(date)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-secondary-theme text-white text-sm font-medium rounded-lg hover:-translate-y-0.5 cursor-pointer"
                      title="Add to Google Calendar"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="#0b333f"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
