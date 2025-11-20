export type AvailabilitySlot = {
  start: string;
  end: string;
  mode: string;
};

export type DayAvailability = {
  day: string;
  slots: AvailabilitySlot[];
};

export type DoctorSummary = {
  id: string;
  name: string;
  department: string;
  specialties: string[];
  availability: DayAvailability[];
  experienceYears?: number;
  rating?: number;
  consultationFee?: number;
  languages?: string[];
  consultationModes?: string[];
  avatar?: string;
  location?: string;
};

