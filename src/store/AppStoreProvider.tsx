"use client";

import { useState, useCallback, useEffect, useMemo, ReactNode } from "react";
import { AppData, OrgNode, Member } from "@/types";
import { AppStore, AppStoreContext } from "./app-store";
import { mockData } from "@/lib/mock-data";
import { isFirebaseConfigured, getDb } from "@/lib/firebase";
import { ref, onValue, set } from "firebase/database";

function useFirebaseSync(
  data: AppData,
  setData: (data: AppData) => void,
  initialized: boolean
) {
  useEffect(() => {
    if (!isFirebaseConfigured()) return;

    const db = getDb();
    const dataRef = ref(db, "appData");

    const unsubscribe = onValue(dataRef, (snapshot) => {
      const val = snapshot.val();
      if (val) {
        setData({
          nodes: val.nodes || {},
          members: val.members || {},
        });
      }
    });

    return () => unsubscribe();
    // Only run on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured() || !initialized) return;

    const db = getDb();
    const dataRef = ref(db, "appData");
    set(dataRef, data);
  }, [data, initialized]);
}

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(mockData);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Mark as initialized after first render to prevent
    // writing mock data to Firebase before we've loaded
    const timer = setTimeout(() => setInitialized(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useFirebaseSync(data, setData, initialized);

  const addNode = useCallback((node: OrgNode) => {
    setData((prev) => ({
      ...prev,
      nodes: { ...prev.nodes, [node.id]: node },
    }));
  }, []);

  const updateNode = useCallback((id: string, updates: Partial<OrgNode>) => {
    setData((prev) => {
      const existing = prev.nodes[id];
      if (!existing) return prev;
      return {
        ...prev,
        nodes: { ...prev.nodes, [id]: { ...existing, ...updates } },
      };
    });
  }, []);

  const deleteNode = useCallback((id: string) => {
    setData((prev) => {
      const newNodes = { ...prev.nodes };
      // Delete this node and all children recursively
      const toDelete = [id];
      const findChildren = (parentId: string) => {
        Object.values(newNodes).forEach((n) => {
          if (n.parentId === parentId) {
            toDelete.push(n.id);
            findChildren(n.id);
          }
        });
      };
      findChildren(id);
      toDelete.forEach((nid) => delete newNodes[nid]);

      // Clean up member nodeIds references
      const newMembers = { ...prev.members };
      Object.values(newMembers).forEach((m) => {
        if (m.nodeIds.some((nid) => toDelete.includes(nid))) {
          newMembers[m.id] = {
            ...m,
            nodeIds: m.nodeIds.filter((nid) => !toDelete.includes(nid)),
          };
        }
      });

      return { nodes: newNodes, members: newMembers };
    });
  }, []);

  const addMember = useCallback((member: Member) => {
    setData((prev) => ({
      ...prev,
      members: { ...prev.members, [member.id]: member },
    }));
  }, []);

  const updateMember = useCallback(
    (id: string, updates: Partial<Member>) => {
      setData((prev) => {
        const existing = prev.members[id];
        if (!existing) return prev;
        return {
          ...prev,
          members: { ...prev.members, [id]: { ...existing, ...updates } },
        };
      });
    },
    []
  );

  const deleteMember = useCallback((id: string) => {
    setData((prev) => {
      const newMembers = { ...prev.members };
      delete newMembers[id];

      // Clear responsibleMemberId references
      const newNodes = { ...prev.nodes };
      Object.values(newNodes).forEach((n) => {
        if (n.responsibleMemberId === id) {
          newNodes[n.id] = { ...n, responsibleMemberId: null };
        }
      });

      return { nodes: newNodes, members: newMembers };
    });
  }, []);

  const getChildNodes = useCallback(
    (parentId: string | null) => {
      return Object.values(data.nodes)
        .filter((n) => n.parentId === parentId)
        .sort((a, b) => a.order - b.order);
    },
    [data.nodes]
  );

  const getMembersForNode = useCallback(
    (nodeId: string) => {
      return Object.values(data.members).filter((m) =>
        m.nodeIds.includes(nodeId)
      );
    },
    [data.members]
  );

  const getMemberById = useCallback(
    (id: string) => data.members[id],
    [data.members]
  );

  const getNodeById = useCallback(
    (id: string) => data.nodes[id],
    [data.nodes]
  );

  const store: AppStore = useMemo(
    () => ({
      data,
      addNode,
      updateNode,
      deleteNode,
      addMember,
      updateMember,
      deleteMember,
      getChildNodes,
      getMembersForNode,
      getMemberById,
      getNodeById,
    }),
    [
      data,
      addNode,
      updateNode,
      deleteNode,
      addMember,
      updateMember,
      deleteMember,
      getChildNodes,
      getMembersForNode,
      getMemberById,
      getNodeById,
    ]
  );

  return (
    <AppStoreContext.Provider value={store}>{children}</AppStoreContext.Provider>
  );
}
