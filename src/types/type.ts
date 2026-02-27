// universities card
export interface University {
  // MongoDB document id (stringified) – optional on the client but provided by the API
  _id?: string;

  name: string;
  country: string;
  region: string;
  city: string;
  tuitionFee: number;
  ranking: number;
  establishedYear: number;
  type: "Public" | "Private";
  ieltsRequirement: number;
  scholarshipAvailable: boolean;
  image: string;
}
