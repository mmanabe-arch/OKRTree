"use client";

import { useState } from "react";
import { Member, KeyResult } from "@/types";
import { useAppStore } from "@/store/app-store";
import { MemberAvatar } from "@/components/ui/MemberAvatar";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { v4 as uuidv4 } from "uuid";

function MemberEditForm({
  member,
  onSave,
  onCancel,
}: {
  member?: Member;
  onSave: (data: Omit<Member, "id"> & { id?: string }) => void;
  onCancel: () => void;
}) {
  const { data } = useAppStore();
  const allNodes = Object.values(data.nodes);

  const [name, setName] = useState(member?.name || "");
  const [iconUrl, setIconUrl] = useState(member?.iconUrl || "");
  const [nodeIds, setNodeIds] = useState<string[]>(member?.nodeIds || []);
  const [personalObjective, setPersonalObjective] = useState(
    member?.personalObjective || ""
  );
  const [personalKeyResults, setPersonalKeyResults] = useState<KeyResult[]>(
    member?.personalKeyResults || []
  );
  const [weeklyGoal, setWeeklyGoal] = useState(member?.weeklyGoal || "");

  const toggleNode = (nodeId: string) => {
    setNodeIds((prev) =>
      prev.includes(nodeId)
        ? prev.filter((id) => id !== nodeId)
        : [...prev, nodeId]
    );
  };

  const updateKR = (index: number, field: keyof KeyResult, value: string | number) => {
    const updated = [...personalKeyResults];
    updated[index] = { ...updated[index], [field]: value };
    setPersonalKeyResults(updated);
  };

  const handleSubmit = () => {
    if (!name.trim()) return;
    onSave({
      id: member?.id,
      name: name.trim(),
      iconUrl,
      nodeIds,
      personalObjective,
      personalKeyResults: personalKeyResults.filter((kr) => kr.title.trim()),
      weeklyGoal,
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">
            氏名 *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            placeholder="山田 太郎"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">
            アイコン画像URL
          </label>
          <input
            type="text"
            value={iconUrl}
            onChange={(e) => setIconUrl(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            placeholder="https://..."
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-2">
          所属部署（複数選択可）
        </label>
        <div className="flex flex-wrap gap-2">
          {allNodes.map((node) => (
            <button
              key={node.id}
              onClick={() => toggleNode(node.id)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                nodeIds.includes(node.id)
                  ? "bg-green-100 border-green-400 text-green-800"
                  : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {node.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          個人 Objective
        </label>
        <textarea
          value={personalObjective}
          onChange={(e) => setPersonalObjective(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none"
          rows={2}
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-gray-600">
            個人 Key Results
          </label>
          <button
            onClick={() =>
              setPersonalKeyResults([
                ...personalKeyResults,
                { title: "", progress: 0 },
              ])
            }
            className="text-xs text-green-600 hover:text-green-800 font-medium"
          >
            + 追加
          </button>
        </div>
        <div className="space-y-2">
          {personalKeyResults.map((kr, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="text"
                value={kr.title}
                onChange={(e) => updateKR(i, "title", e.target.value)}
                placeholder="KRタイトル"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              />
              <input
                type="number"
                min={0}
                max={100}
                value={kr.progress}
                onChange={(e) =>
                  updateKR(i, "progress", parseInt(e.target.value) || 0)
                }
                className="w-16 border border-gray-300 rounded-lg px-2 py-1.5 text-sm text-center focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              />
              <span className="text-xs text-gray-500">%</span>
              <button
                onClick={() =>
                  setPersonalKeyResults(personalKeyResults.filter((_, idx) => idx !== i))
                }
                className="text-gray-400 hover:text-red-500"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          今週の個人目標
        </label>
        <input
          type="text"
          value={weeklyGoal}
          onChange={(e) => setWeeklyGoal(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 font-medium"
        >
          キャンセル
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
        >
          {member ? "更新" : "追加"}
        </button>
      </div>
    </div>
  );
}

export function MemberManagement({ onClose }: { onClose: () => void }) {
  const { data, addMember, updateMember, deleteMember, getNodeById } =
    useAppStore();
  const members = Object.values(data.members);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const handleSave = (memberData: Omit<Member, "id"> & { id?: string }) => {
    if (memberData.id) {
      updateMember(memberData.id, memberData);
    } else {
      addMember({ ...memberData, id: uuidv4() } as Member);
    }
    setEditingId(null);
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("このメンバーを削除しますか？")) {
      deleteMember(id);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-gray-50 rounded-xl shadow-2xl w-[700px] max-h-[85vh] overflow-hidden z-10 flex flex-col">
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between shrink-0">
          <h2 className="text-lg font-bold text-gray-900">メンバー管理</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setIsAdding(true);
                setEditingId(null);
              }}
              className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
            >
              + メンバー追加
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {isAdding && (
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                新しいメンバー
              </h3>
              <MemberEditForm
                onSave={handleSave}
                onCancel={() => setIsAdding(false)}
              />
            </div>
          )}

          {members.map((member) =>
            editingId === member.id ? (
              <MemberEditForm
                key={member.id}
                member={member}
                onSave={handleSave}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div
                key={member.id}
                className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4 hover:border-green-300 transition-colors"
              >
                <MemberAvatar
                  name={member.name}
                  iconUrl={member.iconUrl || undefined}
                  size="lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900">
                    {member.name}
                  </div>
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
                  {member.personalObjective && (
                    <div className="text-xs text-gray-500 mt-1 truncate">
                      {member.personalObjective}
                    </div>
                  )}
                </div>
                <div className="w-24">
                  {member.personalKeyResults.length > 0 && (
                    <ProgressBar
                      progress={Math.round(
                        member.personalKeyResults.reduce(
                          (sum, kr) => sum + kr.progress,
                          0
                        ) / member.personalKeyResults.length
                      )}
                      size="sm"
                    />
                  )}
                </div>
                <div className="flex gap-1 shrink-0">
                  <button
                    onClick={() => {
                      setEditingId(member.id);
                      setIsAdding(false);
                    }}
                    className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                    title="編集"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(member.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    title="削除"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
