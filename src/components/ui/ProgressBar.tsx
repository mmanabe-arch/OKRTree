"use client";

interface ProgressBarProps {
  progress: number;
  size?: "sm" | "md";
  showLabel?: boolean;
}

export function ProgressBar({
  progress,
  size = "md",
  showLabel = true,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, progress));
  const height = size === "sm" ? "h-1.5" : "h-2.5";

  const getColor = () => {
    if (clamped >= 70) return "bg-green-500";
    if (clamped >= 40) return "bg-yellow-500";
    return "bg-orange-500";
  };

  return (
    <div className="flex items-center gap-2 w-full">
      <div className={`flex-1 bg-gray-200 rounded-full ${height}`}>
        <div
          className={`${height} rounded-full ${getColor()} transition-all duration-300`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-gray-600 font-medium min-w-[32px] text-right">
          {clamped}%
        </span>
      )}
    </div>
  );
}
