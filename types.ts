
export interface RoadmapStep {
  title: string;
  description: string;
  resources: string[];
}

export interface Roadmap {
  title: string;
  steps: RoadmapStep[];
}

export interface ScheduleEntry {
  time: string;
  task: string;
  subject?: string;
}

export interface Schedule {
  title: string;
  entries: ScheduleEntry[];
}
