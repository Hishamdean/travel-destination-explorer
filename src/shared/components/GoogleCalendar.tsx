import classNames from "classnames";
import { useState } from "react";

interface GoogleCalendarProps {
  calendarUrl: string;
}

const GoogleCalendar = ({ calendarUrl }: GoogleCalendarProps) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  return (
    <div className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-lg overflow-hidden shadow-md">
      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 animate-pulse z-10">
          <div className="text-gray-500 font-medium animate-pulse">
            Loading calendar...
          </div>
        </div>
      )}

      {/* Responsive iframe */}
      <iframe
        className={classNames(
          "w-full h-full transition-opacity duration-500",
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
