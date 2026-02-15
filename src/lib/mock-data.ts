import { AppData } from "@/types";

export const mockData: AppData = {
  nodes: {
    "node-1": {
      id: "node-1",
      name: "BuddyUs",
      parentId: null,
      responsibleMemberId: "member-1",
      objective: "日本のスタートアップエコシステムを革新する",
      keyResults: [
        { title: "ARR 1億円達成", progress: 45 },
        { title: "顧客満足度NPS 50以上", progress: 60 },
        { title: "従業員エンゲージメント80%以上", progress: 70 },
      ],
      weeklyActions: [
        "Q2の事業計画レビュー",
        "新規パートナーシップ候補との面談",
      ],
      order: 0,
    },
    "node-2": {
      id: "node-2",
      name: "プロダクト事業部",
      parentId: "node-1",
      responsibleMemberId: "member-2",
      objective: "ユーザーに愛されるプロダクトを作る",
      keyResults: [
        { title: "MAU 10,000達成", progress: 35 },
        { title: "チャーンレート2%以下", progress: 50 },
        { title: "新機能リリース月2回", progress: 80 },
      ],
      weeklyActions: [
        "ユーザーインタビュー3件実施",
        "v2.0リリースノート作成",
      ],
      order: 0,
    },
    "node-3": {
      id: "node-3",
      name: "営業部",
      parentId: "node-1",
      responsibleMemberId: "member-3",
      objective: "持続的な収益基盤を構築する",
      keyResults: [
        { title: "新規契約 月10件", progress: 40 },
        { title: "既存顧客アップセル率20%", progress: 25 },
        { title: "パイプライン3億円", progress: 55 },
      ],
      weeklyActions: [
        "大手企業A社への提案書作成",
        "展示会出展準備",
      ],
      order: 1,
    },
    "node-4": {
      id: "node-4",
      name: "開発チーム",
      parentId: "node-2",
      responsibleMemberId: "member-4",
      objective: "高品質なプロダクトを迅速にデリバリーする",
      keyResults: [
        { title: "スプリント完了率90%以上", progress: 85 },
        { title: "バグ修正SLA 24時間以内", progress: 70 },
      ],
      weeklyActions: [
        "Sprint 12のプランニング",
        "パフォーマンス改善タスク着手",
      ],
      order: 0,
    },
    "node-5": {
      id: "node-5",
      name: "デザインチーム",
      parentId: "node-2",
      responsibleMemberId: "member-5",
      objective: "一貫性のある優れたUXを提供する",
      keyResults: [
        { title: "デザインシステム完成度80%", progress: 65 },
        { title: "ユーザビリティスコア85点", progress: 50 },
      ],
      weeklyActions: [
        "新規画面のワイヤーフレーム作成",
        "デザインレビュー会の実施",
      ],
      order: 1,
    },
    "node-6": {
      id: "node-6",
      name: "インサイドセールス",
      parentId: "node-3",
      responsibleMemberId: "member-6",
      objective: "質の高いリードを安定的に供給する",
      keyResults: [
        { title: "SQL月50件", progress: 30 },
        { title: "アポイント獲得率15%", progress: 45 },
      ],
      weeklyActions: [
        "メールキャンペーンA/Bテスト実施",
        "ターゲットリスト更新",
      ],
      order: 0,
    },
  },
  members: {
    "member-1": {
      id: "member-1",
      name: "田中 太郎",
      iconUrl: "",
      nodeIds: ["node-1"],
      personalObjective: "全社戦略の実行と組織力強化",
      personalKeyResults: [
        { title: "四半期目標達成率90%以上", progress: 50 },
        { title: "経営会議の質を改善", progress: 60 },
      ],
      weeklyGoal: "Q2事業計画の最終確定とボードメンバーへの共有",
    },
    "member-2": {
      id: "member-2",
      name: "鈴木 花子",
      iconUrl: "",
      nodeIds: ["node-2"],
      personalObjective: "プロダクト戦略の実行",
      personalKeyResults: [
        { title: "ロードマップの策定と実行", progress: 70 },
        { title: "チーム生産性20%向上", progress: 40 },
      ],
      weeklyGoal: "v2.0のローンチ準備完了",
    },
    "member-3": {
      id: "member-3",
      name: "佐藤 次郎",
      iconUrl: "",
      nodeIds: ["node-3"],
      personalObjective: "営業組織の効率化と売上拡大",
      personalKeyResults: [
        { title: "営業プロセス標準化", progress: 55 },
        { title: "チーム目標達成率85%", progress: 35 },
      ],
      weeklyGoal: "A社向け提案の完成と社内レビュー",
    },
    "member-4": {
      id: "member-4",
      name: "高橋 健一",
      iconUrl: "",
      nodeIds: ["node-4"],
      personalObjective: "開発生産性の最大化",
      personalKeyResults: [
        { title: "CI/CDパイプライン最適化", progress: 80 },
        { title: "コードレビュー24h以内", progress: 90 },
      ],
      weeklyGoal: "Sprint 12のプランニングとテックデット解消",
    },
    "member-5": {
      id: "member-5",
      name: "山田 美咲",
      iconUrl: "",
      nodeIds: ["node-5"],
      personalObjective: "デザインシステムの構築と展開",
      personalKeyResults: [
        { title: "コンポーネントライブラリ完成", progress: 60 },
        { title: "デザインガイドライン策定", progress: 45 },
      ],
      weeklyGoal: "新規画面3ページのデザイン完成",
    },
    "member-6": {
      id: "member-6",
      name: "伊藤 拓也",
      iconUrl: "",
      nodeIds: ["node-6"],
      personalObjective: "インバウンドリードの最大化",
      personalKeyResults: [
        { title: "リード獲得コスト30%削減", progress: 20 },
        { title: "メール開封率25%達成", progress: 50 },
      ],
      weeklyGoal: "新規メールテンプレートの作成とテスト",
    },
    "member-7": {
      id: "member-7",
      name: "中村 さくら",
      iconUrl: "",
      nodeIds: ["node-2", "node-4"],
      personalObjective: "プロダクト品質の向上",
      personalKeyResults: [
        { title: "テストカバレッジ80%達成", progress: 65 },
        { title: "リグレッションバグ0件", progress: 40 },
      ],
      weeklyGoal: "E2Eテストの拡充とCI統合",
    },
  },
};
