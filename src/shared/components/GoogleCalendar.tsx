import classNames from "classnames";
import { useState } from "react";

interface GoogleCalendarProps {
  calendarUrl: string;
  height?: string;
}

const GoogleCalendar = ({
  calendarUrl,
  height = "100%",
}: GoogleCalendarProps) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  return (
    <div
      className="relative w-full rounded-lg overflow-hidden shadow-md flex-grow"
      style={{ height }}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 animate-pulse z-10">
          <div className="text-gray-500 font-medium">
            Loading google calendar...
          </div>
        </div>
      )}

      <iframe
        className={classNames(
          "w-full h-full duration-500 transition-opacity",
          isLoading ? "opacity-0" : "opacity-100",
        )}
        src={calendarUrl}
        style={{ border: 0 }}
        loading="lazy"
        title="Google Calendar"
        onLoad={() => setIsLoading(false)}
      />
    </div>
  );
};

export default GoogleCalendar;
