import classNames from "classnames";
import { useState } from "react";

interface GoogleMapsProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  height?: string;
}

const GoogleMaps = ({
  latitude,
  longitude,
  zoom = 15,
  height = "350px",
}: GoogleMapsProps): React.JSX.Element => {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const mapSrc = `https://www.google.com/maps?q=${latitude},${longitude}&z=${zoom}&output=embed`;

  return (
    <div
      className="relative w-full rounded-lg overflow-hidden shadow-sm"
      style={{ height }}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 animate-pulse z-10">
          <div className="text-gray-500 font-medium">
            Loading Google Maps...
          </div>
        </div>
      )}

      <iframe
        className={classNames(
          "w-full h-full duration-500 transition-opacity",
          isLoading ? "opacity-0" : "opacity-100",
        )}
        src={mapSrc}
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Google Map"
        onLoad={() => setIsLoading(false)}
      />
    </div>
  );
};

export default GoogleMaps;
