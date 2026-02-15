"use client";

import { useState } from "react";
import { OrgNode, KeyResult } from "@/types";
import { useAppStore } from "@/store/app-store";

interface NodeEditModalProps {
  node: OrgNode;
  onClose: () => void;
}

export function NodeEditModal({ node, onClose }: NodeEditModalProps) {
  const { updateNode, deleteNode, data } = useAppStore();
  const [name, setName] = useState(node.name);
  const [objective, setObjective] = useState(node.objective);
  const [keyResults, setKeyResults] = useState<KeyResult[]>([
    ...node.keyResults,
  ]);
  const [weeklyActions, setWeeklyActions] = useState<string[]>([
    ...node.weeklyActions,
  ]);
  const [responsibleMemberId, setResponsibleMemberId] = useState(
    node.responsibleMemberId || ""
  );

  const members = Object.values(data.members);

  const handleSave = () => {
    updateNode(node.id, {
      name,
      objective,
      keyResults: keyResults.filter((kr) => kr.title.trim()),
      weeklyActions: weeklyActions.filter((a) => a.trim()),
      responsibleMemberId: responsibleMemberId || null,
    });
    onClose();
  };

  const handleDelete = () => {
    if (confirm("このノードと配下のノードを削除しますか？")) {
      deleteNode(node.id);
      onClose();
    }
  };

  const updateKR = (index: number, field: keyof KeyResult, value: string | number) => {
    const updated = [...keyResults];
    updated[index] = { ...updated[index], [field]: value };
    setKeyResults(updated);
  };

  const addKR = () => {
    setKeyResults([...keyResults, { title: "", progress: 0 }]);
  };

  const removeKR = (index: number) => {
    setKeyResults(keyResults.filter((_, i) => i !== index));
  };

  const updateAction = (index: number, value: string) => {
    const updated = [...weeklyActions];
    updated[index] = value;
    setWeeklyActions(updated);
  };

  const addAction = () => {
    setWeeklyActions([...weeklyActions, ""]);
  };

  const removeAction = (index: number) => {
    setWeeklyActions(weeklyActions.filter((_, i) => i !== index));
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-2xl p-6 w-[520px] max-h-[80vh] overflow-y-auto z-10">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-lg font-bold text-gray-900 mb-4">ノードを編集</h2>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-600 mb-1">
            ノード名
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>

        {/* Responsible Person */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-600 mb-1">
            責任者
          </label>
          <select
            value={responsibleMemberId}
            onChange={(e) => setResponsibleMemberId(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          >
            <option value="">未設定</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        {/* Objective */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-600 mb-1">
            Objective
          </label>
          <textarea
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none"
            rows={2}
          />
        </div>

        {/* Key Results */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-gray-600">
              Key Results
            </label>
            <button
              onClick={addKR}
              className="text-xs text-green-600 hover:text-green-800 font-medium"
            >
              + 追加
            </button>
          </div>
          <div className="space-y-2">
            {keyResults.map((kr, i) => (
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
                  onClick={() => removeKR(i)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Actions */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-gray-600">
              今週のアクション
            </label>
            <button
              onClick={addAction}
              className="text-xs text-green-600 hover:text-green-800 font-medium"
            >
              + 追加
            </button>
          </div>
          <div className="space-y-2">
            {weeklyActions.map((action, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={action}
                  onChange={(e) => updateAction(i, e.target.value)}
                  placeholder="アクション内容"
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                />
                <button
                  onClick={() => removeAction(i)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <button
            onClick={handleDelete}
            className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
          >
            削除
          </button>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 font-medium transition-colors"
            >
              キャンセル
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors"
            >
              保存
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
