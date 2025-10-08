export type Destination = {
  id: string;
  name: string;
  location: {
    latitude: number;
    longitude: number;
  };
  image: string;
  description: string;
  suggestedTravelDates: string[];
};
