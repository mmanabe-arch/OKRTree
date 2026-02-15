"use client";

import { useState } from "react";
import { AppStoreProvider } from "@/store/AppStoreProvider";
import { TreeCanvas } from "@/components/tree/TreeCanvas";
import { MemberManagement } from "@/components/members/MemberManagement";

export default function Home() {
  const [showMembers, setShowMembers] = useState(false);

  return (
    <AppStoreProvider>
      <div className="h-screen w-screen flex flex-col bg-white">
        {/* Header */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-900">
                BuddyUs OKR管理ツール
              </h1>
              <p className="text-[10px] text-gray-500">
                組織図・OKR一元管理
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowMembers(true)}
              className="flex items-center gap-1.5 bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              メンバー管理
            </button>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 relative">
          <TreeCanvas />
        </main>

        {/* Member management modal */}
        {showMembers && (
          <MemberManagement onClose={() => setShowMembers(false)} />
        )}
      </div>
    </AppStoreProvider>
  );
}
