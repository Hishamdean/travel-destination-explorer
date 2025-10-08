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
  const mapSrc = `https://www.google.com/maps?q=${latitude},${longitude}&z=${zoom}&output=embed`;

  return (
    <div className="w-full rounded-lg overflow-hidden shadow-sm">
      <iframe
        src={mapSrc}
        width="100%"
        height={height}
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Google Map"
      />
    </div>
  );
};

export default GoogleMaps;
