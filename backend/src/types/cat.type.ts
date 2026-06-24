export interface ICat extends Document {
  name: string;
  breed: string;
  description: string;
  kidsFriendly: boolean;
  apartmentFriendly: boolean;
  lifeSpan: number;
  energyLevel: string;
  color: string;
  image: string;
  createAt?: Date;
  updataAt?: Date;
}
