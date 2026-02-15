"use client";

import { Member } from "@/types";
import { useAppStore } from "@/store/app-store";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { MemberAvatar } from "@/components/ui/MemberAvatar";

interface MemberDetailPanelProps {
  member: Member;
  onClose: () => void;
}

export function MemberDetailPanel({ member, onClose }: MemberDetailPanelProps) {
  const { getNodeById } = useAppStore();

  const avgProgress =
    member.personalKeyResults.length > 0
      ? Math.round(
          member.personalKeyResults.reduce((sum, kr) => sum + kr.progress, 0) /
            member.personalKeyResults.length
        )
      : 0;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-2xl p-6 w-[400px] max-h-[560px] overflow-y-auto z-10">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 mb-5 pb-4 border-b border-gray-100">
          <MemberAvatar
            name={member.name}
            iconUrl={member.iconUrl || undefined}
            size="lg"
          />
          <div>
            <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
            <div className="flex flex-wrap gap-1 mt-1">
              {member.nodeIds.map((nid) => {
                const node = getNodeById(nid);
                return node ? (
                  <span
                    key={nid}
                    className="text-[10px] bg-green-100 text-green-800 px-2 py-0.5 rounded-full"
                  >
                    {node.name}
                  </span>
                ) : null;
              })}
            </div>
          </div>
          <div className="ml-auto">
            <div className="text-xl font-bold text-green-700">{avgProgress}%</div>
          </div>
        </div>

        {/* Personal OKR */}
        {member.personalObjective && (
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-green-800 uppercase tracking-wide mb-2">
              個人 Objective
            </h4>
            <p className="text-sm text-gray-800 mb-3">
              {member.personalObjective}
            </p>
            {member.personalKeyResults.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-green-800 uppercase tracking-wide">
                  個人 Key Results
                </h4>
                {member.personalKeyResults.map((kr, i) => (
                  <div key={i}>
                    <div className="text-xs text-gray-700 mb-0.5">
                      {kr.title}
                    </div>
                    <ProgressBar progress={kr.progress} size="sm" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Weekly Goal */}
        {member.weeklyGoal && (
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-green-800 uppercase tracking-wide mb-2">
              今週の個人目標
            </h4>
            <p className="text-sm text-gray-700 bg-green-50 rounded-lg p-3">
              {member.weeklyGoal}
            </p>
          </div>
        )}

        {/* Belonging departments */}
        <div>
          <h4 className="text-xs font-semibold text-green-800 uppercase tracking-wide mb-2">
            所属部署
          </h4>
          <div className="space-y-1">
            {member.nodeIds.map((nid) => {
              const node = getNodeById(nid);
              return node ? (
                <div
                  key={nid}
                  className="text-sm text-gray-700 flex items-center gap-2"
                >
                  <span className="text-green-500">&#9654;</span>
                  {node.name}
                </div>
              ) : null;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
