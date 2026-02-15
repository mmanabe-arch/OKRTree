export interface KeyResult {
  title: string;
  progress: number; // 0-100
}

export interface OrgNode {
  id: string;
  name: string;
  parentId: string | null;
  responsibleMemberId: string | null;
  objective: string;
  keyResults: KeyResult[];
  weeklyActions: string[];
  order: number;
}

export interface Member {
  id: string;
  name: string;
  iconUrl: string;
  nodeIds: string[];
  personalObjective: string;
  personalKeyResults: KeyResult[];
  weeklyGoal: string;
}

export interface AppData {
  nodes: Record<string, OrgNode>;
  members: Record<string, Member>;
}
