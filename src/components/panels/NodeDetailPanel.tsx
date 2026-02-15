"use client";

import { OrgNode } from "@/types";
import { useAppStore } from "@/store/app-store";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { MemberAvatar } from "@/components/ui/MemberAvatar";

interface NodeDetailPanelProps {
  node: OrgNode;
  position: { x: number; y: number };
  onMemberClick: (memberId: string) => void;
}

export function NodeDetailPanel({
  node,
  position,
  onMemberClick,
}: NodeDetailPanelProps) {
  const { getMembersForNode, getMemberById } = useAppStore();
  const members = getMembersForNode(node.id);
  const responsible = node.responsibleMemberId
    ? getMemberById(node.responsibleMemberId)
    : null;

  const avgProgress =
    node.keyResults.length > 0
      ? Math.round(
          node.keyResults.reduce((sum, kr) => sum + kr.progress, 0) /
            node.keyResults.length
        )
      : 0;

  return (
    <div
      className="fixed z-50 bg-white rounded-xl shadow-2xl border border-gray-200 p-5 w-[360px] max-h-[480px] overflow-y-auto animate-in fade-in duration-150"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
        {responsible && (
          <MemberAvatar
            name={responsible.name}
            iconUrl={responsible.iconUrl || undefined}
            size="lg"
          />
        )}
        <div>
          <h3 className="text-base font-bold text-gray-900">{node.name}</h3>
          {responsible && (
            <p className="text-xs text-gray-500">{responsible.name}</p>
          )}
        </div>
        <div className="ml-auto">
          <div className="text-lg font-bold text-green-700">{avgProgress}%</div>
        </div>
      </div>

      {/* OKR Section */}
      {node.objective && (
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-green-800 uppercase tracking-wide mb-2">
            Objective
          </h4>
          <p className="text-sm text-gray-800 mb-3">{node.objective}</p>
          {node.keyResults.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-green-800 uppercase tracking-wide">
                Key Results
              </h4>
              {node.keyResults.map((kr, i) => (
                <div key={i}>
                  <div className="text-xs text-gray-700 mb-0.5">{kr.title}</div>
                  <ProgressBar progress={kr.progress} size="sm" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Weekly Actions */}
      {node.weeklyActions.length > 0 && (
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-green-800 uppercase tracking-wide mb-2">
            今週のアクション
          </h4>
          <ul className="space-y-1">
            {node.weeklyActions.map((action, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                <span className="text-green-500 mt-0.5">&#9679;</span>
                {action}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Members */}
      {members.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-green-800 uppercase tracking-wide mb-2">
            所属メンバー
          </h4>
          <div className="flex flex-wrap gap-2">
            {members.map((m) => (
              <div
                key={m.id}
                className="flex items-center gap-1.5 bg-gray-50 rounded-full px-2 py-1 hover:bg-green-50 transition-colors cursor-pointer"
                onClick={() => onMemberClick(m.id)}
              >
                <MemberAvatar
                  name={m.name}
                  iconUrl={m.iconUrl || undefined}
                  size="sm"
                />
                <span className="text-xs text-gray-700">{m.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
