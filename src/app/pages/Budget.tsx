import { DollarSign, TrendingUp, AlertTriangle, Filter } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import KPICard from "../components/dashboard/KPICard";
import { budgetData } from "../data/mockData";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function Budget() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-track":
        return "bg-green-100 text-green-800 border-green-200";
      case "at-risk":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "critical":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatCurrency = (amount: number) => {
    return `KES ${(amount / 1000000).toFixed(1)}M`;
  };

  const getBarColor = (absorption: number) => {
    if (absorption >= 75) return "#10b981";
    if (absorption >= 60) return "#3b82f6";
    if (absorption >= 50) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Budget & Financial Oversight
          </h1>
          <p className="text-gray-600 mt-1">
            Monitor county budget execution, departmental spending, and identify
            financial risks
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter Period
          </Button>
          <Button>Generate Report</Button>
        </div>
      </div>

      {/* Budget Overview KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Total Budget"
          value={formatCurrency(budgetData.overview.totalBudget)}
          status="info"
        />
        <KPICard
          title="Allocated"
          value={formatCurrency(budgetData.overview.allocated)}
          subtitle={`${((budgetData.overview.allocated / budgetData.overview.totalBudget) * 100).toFixed(1)}% of total`}
          status="info"
        />
        <KPICard
          title="Spent"
          value={formatCurrency(budgetData.overview.spent)}
          subtitle={`${((budgetData.overview.spent / budgetData.overview.allocated) * 100).toFixed(1)}% absorption`}
          status="warning"
        />
        <KPICard
          title="Absorption Rate"
          value={`${budgetData.overview.absorption.toFixed(1)}%`}
          status="warning"
        />
        <KPICard
          title="Variance"
          value={`${budgetData.overview.variance.toFixed(1)}%`}
          subtitle="Below projected"
          status="danger"
        />
      </div>

      {/* Monthly Spending Trend */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Monthly Spending Trend
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={budgetData.monthlySpending}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis
              tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
            />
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
              strokeWidth={3}
              name="Amount Spent"
              dot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Department Budget Performance */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Departmental Budget Performance
          </h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Department</TableHead>
              <TableHead>Allocated</TableHead>
              <TableHead>Spent</TableHead>
              <TableHead>Absorption</TableHead>
              <TableHead>Projects</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {budgetData.departments.map((dept) => (
              <TableRow key={dept.name}>
                <TableCell className="font-medium">{dept.name}</TableCell>
                <TableCell>{formatCurrency(dept.allocated)}</TableCell>
                <TableCell>{formatCurrency(dept.spent)}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${dept.absorption}%`,
                          backgroundColor: getBarColor(dept.absorption),
                        }}
                      />
                    </div>
                    <span className="font-medium text-sm">
                      {dept.absorption.toFixed(1)}%
                    </span>
                  </div>
                </TableCell>
                <TableCell>{dept.projects}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(dept.status)}>
                    {dept.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Budget Absorption Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">
          Department Absorption Comparison
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={budgetData.departments}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={120} />
            <YAxis />
            <Tooltip formatter={(value: number) => `${value}%`} />
            <Legend />
            <Bar dataKey="absorption" name="Absorption Rate (%)">
              {budgetData.departments.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.absorption)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Financial Red Flags */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <h3 className="text-lg font-semibold">Financial Red Flags & Alerts</h3>
        </div>
        <div className="space-y-4">
          {budgetData.redFlags.map((flag) => (
            <div
              key={flag.id}
              className={`p-4 rounded-lg border-2 ${
                flag.severity === "high"
                  ? "bg-red-50 border-red-300"
                  : "bg-yellow-50 border-yellow-300"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-sm text-gray-600">
                      {flag.id}
                    </span>
                    <Badge
                      className={
                        flag.severity === "high"
                          ? "bg-red-200 text-red-800"
                          : "bg-yellow-200 text-yellow-800"
                      }
                    >
                      {flag.severity} severity
                    </Badge>
                  </div>
                  <div className="font-semibold text-gray-900 mb-1">
                    {flag.department}
                  </div>
                  <div className="text-gray-700 mb-3">{flag.issue}</div>
                  <div className="bg-white bg-opacity-60 p-3 rounded border border-gray-300">
                    <div className="text-xs font-medium text-gray-600 mb-1">
                      RECOMMENDATION:
                    </div>
                    <div className="text-sm text-gray-800">
                      {flag.recommendation}
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Investigate
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Budget Allocation Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Top Spending Departments
          </h3>
          <div className="space-y-3">
            {budgetData.departments
              .sort((a, b) => b.spent - a.spent)
              .slice(0, 5)
              .map((dept) => (
                <div key={dept.name} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{dept.name}</span>
                      <span className="text-sm text-gray-600">
                        {formatCurrency(dept.spent)}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600"
                        style={{
                          width: `${(dept.spent / budgetData.overview.spent) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Departments Requiring Attention
          </h3>
          <div className="space-y-3">
            {budgetData.departments
              .filter((d) => d.status === "at-risk" || d.status === "critical")
              .map((dept) => (
                <div
                  key={dept.name}
                  className={`p-4 rounded-lg border ${getStatusColor(dept.status)}`}
                >
                  <div className="font-semibold">{dept.name}</div>
                  <div className="text-sm mt-1">
                    Absorption: {dept.absorption.toFixed(1)}%
                  </div>
                  <div className="text-sm">
                    Spent: {formatCurrency(dept.spent)} of{" "}
                    {formatCurrency(dept.allocated)}
                  </div>
                  <Badge className="mt-2" variant="outline">
                    {dept.projects} projects
                  </Badge>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
