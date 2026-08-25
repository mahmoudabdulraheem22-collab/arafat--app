export type JourneyType = 'hajj' | 'umrah' | 'none';

export type RitualStepStatus = 'not_started' | 'in_progress' | 'completed' | 'skipped';

export type RitualStep = {
  id: string;
  order: number;
  titleAr: string;
  summaryAr: string;
  instructionsAr: string[];
  duaId?: string;
  notesAr?: string[];
  warningsAr?: string[];
  status: RitualStepStatus;
};

export type JourneyProgress = {
  journeyType: JourneyType;
  completedStepIds: string[];
  currentStepId: string | null;
  percentComplete: number;
  updatedAt: string | null;
};
