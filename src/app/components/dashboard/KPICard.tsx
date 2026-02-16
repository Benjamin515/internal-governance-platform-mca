interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  status?: "success" | "warning" | "danger" | "info";
}

export default function KPICard({
  title,
  value,
  subtitle,
  trend,
  icon,
  status = "info",
}: KPICardProps) {
  const statusColors = {
    success: "bg-green-50 border-green-200",
    warning: "bg-yellow-50 border-yellow-200",
    danger: "bg-red-50 border-red-200",
    info: "bg-blue-50 border-blue-200",
  };

  const iconColors = {
    success: "text-green-600",
    warning: "text-yellow-600",
    danger: "text-red-600",
    info: "text-blue-600",
  };

  return (
    <div
      className={`p-6 rounded-lg border-2 ${statusColors[status]} transition-all hover:shadow-md`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="text-sm font-medium text-gray-600 mb-1">{title}</div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
          {subtitle && (
            <div className="text-xs text-gray-500">{subtitle}</div>
          )}
          {trend && (
            <div
              className={`text-xs font-medium mt-2 ${
                trend.isPositive ? "text-green-600" : "text-red-600"
              }`}
            >
              {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}% vs last
              period
            </div>
          )}
        </div>
        {icon && (
          <div className={`${iconColors[status]} opacity-80`}>{icon}</div>
        )}
      </div>
    </div>
  );
}
