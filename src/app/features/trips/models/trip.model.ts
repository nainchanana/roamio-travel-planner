export interface Trip {
  id?: number;  // MUST BE INCLUDED
  title: string;
  startDate: string;
  endDate: string;
  travelers: number;

  budget?: number | null;
  theme?: string | null;
  destinationCountry?: string | null;
  destinationCity?: string | null;
  notes?: string | null;
}
