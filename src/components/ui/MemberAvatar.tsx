"use client";

interface MemberAvatarProps {
  name: string;
  iconUrl?: string;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

const sizeClasses = {
  sm: "w-6 h-6 text-[10px]",
  md: "w-8 h-8 text-xs",
  lg: "w-12 h-12 text-base",
};

function getInitials(name: string): string {
  const parts = name.split(/\s+/);
  if (parts.length >= 2) {
    return parts[parts.length - 1].charAt(0);
  }
  return name.charAt(0);
}

function getColorFromName(name: string): string {
  const colors = [
    "bg-green-600",
    "bg-green-700",
    "bg-green-500",
    "bg-emerald-600",
    "bg-teal-600",
    "bg-green-800",
    "bg-emerald-500",
    "bg-teal-500",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function MemberAvatar({
  name,
  iconUrl,
  size = "md",
  onClick,
}: MemberAvatarProps) {
  const classes = `${sizeClasses[size]} rounded-full flex items-center justify-center text-white font-medium shrink-0 ${
    onClick ? "cursor-pointer hover:ring-2 hover:ring-green-400 transition-all" : ""
  }`;

  if (iconUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={iconUrl}
        alt={name}
        className={`${classes} object-cover`}
        onClick={onClick}
      />
    );
  }

  return (
    <div className={`${classes} ${getColorFromName(name)}`} onClick={onClick} title={name}>
      {getInitials(name)}
    </div>
  );
}
