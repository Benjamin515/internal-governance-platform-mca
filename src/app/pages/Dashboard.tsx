import {
  FileText,
  Users,
  DollarSign,
  FolderKanban,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react";
import KPICard from "../components/dashboard/KPICard";
import { Card } from "../components/ui/card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  legislativeData,
  wardCasesData,
  budgetData,
  projectsData,
  workflowData,
  complianceData,
} from "../data/mockData";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Executive Dashboard
        </h1>
        <p className="text-gray-600 mt-1">
          Real-time overview of MCA office performance and activities
        </p>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Legislative Activity"
          value={legislativeData.kpis.billsIntroduced}
          subtitle="Bills introduced this term"
          icon={<FileText className="w-8 h-8" />}
          status="success"
          trend={{ value: 12, isPositive: true }}
        />
        <KPICard
          title="Active Ward Cases"
          value={wardCasesData.kpis.activeCases}
          subtitle={`${wardCasesData.kpis.resolvedCases} resolved`}
          icon={<Users className="w-8 h-8" />}
          status="info"
        />
        <KPICard
          title="Budget Absorption"
          value={`${budgetData.overview.absorption.toFixed(1)}%`}
          subtitle="County-wide performance"
          icon={<DollarSign className="w-8 h-8" />}
          status="warning"
        />
        <KPICard
          title="Projects On Track"
          value={projectsData.kpis.onSchedule}
          subtitle={`of ${projectsData.kpis.totalProjects} total`}
          icon={<FolderKanban className="w-8 h-8" />}
          status="success"
        />
      </div>

      {/* Performance Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard
          title="Committee Participation"
          value={`${legislativeData.kpis.committeeParticipation}%`}
          icon={<CheckCircle className="w-7 h-7" />}
          status="success"
        />
        <KPICard
          title="Avg Case Resolution"
          value={`${wardCasesData.kpis.avgResolutionTime} days`}
          icon={<Clock className="w-7 h-7" />}
          status="info"
        />
        <KPICard
          title="Compliance Score"
          value={`${complianceData.complianceStatus.statutoryDeadlinesMet}%`}
          icon={<TrendingUp className="w-7 h-7" />}
          status="success"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Spending Trend */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Monthly Budget Spending
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={budgetData.monthlySpending}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value: number) =>
                  `KES ${(value / 1000000).toFixed(1)}M`
                }
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#10b981"
                strokeWidth={2}
                name="Amount Spent"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Ward Cases by Category */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Ward Cases by Category
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={wardCasesData.categoryBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, count }) => `${category}: ${count}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
              >
                {wardCasesData.categoryBreakdown.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Budget Absorption */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Department Budget Absorption
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={budgetData.departments}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip formatter={(value: number) => `${value}%`} />
              <Legend />
              <Bar dataKey="absorption" fill="#3b82f6" name="Absorption %" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Project Progress */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Project Milestone Tracking
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={projectsData.milestoneTracking}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="planned" fill="#94a3b8" name="Planned" />
              <Bar dataKey="completed" fill="#10b981" name="Completed" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Alerts and Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Critical Alerts */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-semibold">Critical Alerts</h3>
          </div>
          <div className="space-y-3">
            {budgetData.redFlags.map((flag) => (
              <div
                key={flag.id}
                className="p-4 bg-red-50 border border-red-200 rounded-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-gray-900">
                      {flag.department}
                    </div>
                    <div className="text-sm text-gray-700 mt-1">
                      {flag.issue}
                    </div>
                    <div className="text-xs text-gray-600 mt-2 italic">
                      Recommendation: {flag.recommendation}
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      flag.severity === "high"
                        ? "bg-red-200 text-red-800"
                        : "bg-yellow-200 text-yellow-800"
                    }`}
                  >
                    {flag.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Deadlines */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold">Upcoming Deadlines</h3>
          </div>
          <div className="space-y-3">
            {complianceData.upcomingDeadlines.map((deadline) => (
              <div
                key={deadline.id}
                className="p-4 bg-blue-50 border border-blue-200 rounded-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-gray-900">
                      {deadline.item}
                    </div>
                    <div className="text-sm text-gray-700 mt-1">
                      Due: {deadline.deadline}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">
                      {deadline.daysLeft}
                    </div>
                    <div className="text-xs text-gray-600">days left</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {complianceData.activityLog.map((log, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-gray-900">{log.action}</div>
                  <div className="text-xs text-gray-500">{log.timestamp}</div>
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {log.user} • {log.module}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
