import { useState } from "react";

interface DestinationCardProps {
  name: string;
  imageUrl: string;
  onClick?: () => void;
}

export const defaultImage =
  "https://placehold.co/400x400/0b333f/baeb1e?text=Image+Unavailable";

const DestinationCard = ({
  name,
  imageUrl,
  onClick,
}: DestinationCardProps): React.JSX.Element => {
  const [imageSrc, setImageSrc] = useState<string>(imageUrl);

  const handleImageError = () => {
    setImageSrc(defaultImage);
  };

  return (
    <div
      onClick={onClick}
      className="flex flex-col space-y-2 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105"
    >
      <div className="relative w-full aspect-square overflow-hidden rounded-lg bg-gray-100">
        <img
          src={imageSrc}
          // alt={name} NOTE: not adding the alt here just cause the name is attached still to the image and wanna avoid duplicating name print here
          className="absolute inset-0 w-full h-full object-cover"
          onError={handleImageError}
          loading="lazy"
        />
      </div>
      <div className="bg-black opacity-80 -mt-8 rounded-b-md">
        <span>{name}</span>
      </div>
    </div>
  );
};

export default DestinationCard;
