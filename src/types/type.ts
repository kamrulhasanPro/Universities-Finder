// universities card
export interface University {
  name: string;
  country: string;
  city: string;
  tuitionFee: number;
  ranking: number;
  establishedYear: number;
  type: "Public" | "Private";
  ieltsRequirement: number;
  scholarshipAvailable: boolean;
  image: string;
}
