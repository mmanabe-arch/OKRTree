"use client";

import { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { OrgNode } from "@/types";
import { useAppStore } from "@/store/app-store";
import { MemberAvatar } from "@/components/ui/MemberAvatar";
import { ProgressBar } from "@/components/ui/ProgressBar";

export type OrgTreeNodeData = OrgNode & { label?: string };

function OrgTreeNodeComponent({ data }: NodeProps) {
  const nodeData = data as unknown as OrgTreeNodeData;
  const { getMemberById } = useAppStore();
  const responsible = nodeData.responsibleMemberId
    ? getMemberById(nodeData.responsibleMemberId)
    : null;

  const avgProgress =
    nodeData.keyResults.length > 0
      ? Math.round(
          nodeData.keyResults.reduce((sum, kr) => sum + kr.progress, 0) /
            nodeData.keyResults.length
        )
      : 0;

  return (
    <>
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-green-500 !w-2 !h-2 !border-0"
      />
      <div className="bg-white rounded-xl shadow-md border border-gray-200 px-4 py-3 min-w-[180px] max-w-[220px] hover:shadow-lg transition-shadow duration-200 cursor-pointer">
        <div className="flex items-center gap-2 mb-2">
          {responsible && (
            <MemberAvatar
              name={responsible.name}
              iconUrl={responsible.iconUrl || undefined}
              size="sm"
            />
          )}
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-gray-900 truncate">
              {nodeData.name}
            </div>
            {responsible && (
              <div className="text-[10px] text-gray-500 truncate">
                {responsible.name}
              </div>
            )}
          </div>
        </div>
        <ProgressBar progress={avgProgress} size="sm" />
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-green-500 !w-2 !h-2 !border-0"
      />
    </>
  );
}

export const OrgTreeNode = memo(OrgTreeNodeComponent);
