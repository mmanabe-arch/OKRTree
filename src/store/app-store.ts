"use client";

import { createContext, useContext } from "react";
import { AppData, OrgNode, Member } from "@/types";

export interface AppStore {
  data: AppData;
  // Node operations
  addNode: (node: OrgNode) => void;
  updateNode: (id: string, updates: Partial<OrgNode>) => void;
  deleteNode: (id: string) => void;
  // Member operations
  addMember: (member: Member) => void;
  updateMember: (id: string, updates: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  // Utility
  getChildNodes: (parentId: string | null) => OrgNode[];
  getMembersForNode: (nodeId: string) => Member[];
  getMemberById: (id: string) => Member | undefined;
  getNodeById: (id: string) => OrgNode | undefined;
}

export const AppStoreContext = createContext<AppStore | null>(null);

export function useAppStore(): AppStore {
  const store = useContext(AppStoreContext);
  if (!store) {
    throw new Error("useAppStore must be used within AppStoreProvider");
  }
  return store;
}
