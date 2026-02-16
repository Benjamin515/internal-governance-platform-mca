import { Users, Plus, Filter, MapPin, AlertCircle } from "lucide-react";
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
import { wardCasesData } from "../data/mockData";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

const trendData = [
  { month: "Aug", count: 42 },
  { month: "Sep", count: 38 },
  { month: "Oct", count: 51 },
  { month: "Nov", count: 45 },
  { month: "Dec", count: 35 },
  { month: "Jan", count: 48 },
  { month: "Feb", count: 47 },
];

export default function WardOperations() {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "resolved":
        return "bg-green-100 text-green-800 border-green-200";
      case "in progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "escalated":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Ward Operations & Case Management
          </h1>
          <p className="text-gray-600 mt-1">
            Manage ward issues, track resolutions, and monitor constituent
            services
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Case
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Total Cases"
          value={wardCasesData.kpis.totalCases}
          status="info"
        />
        <KPICard
          title="Active Cases"
          value={wardCasesData.kpis.activeCases}
          status="warning"
        />
        <KPICard
          title="Resolved Cases"
          value={wardCasesData.kpis.resolvedCases}
          status="success"
        />
        <KPICard
          title="Avg Resolution Time"
          value={`${wardCasesData.kpis.avgResolutionTime} days`}
          status="info"
        />
        <KPICard
          title="Escalated Cases"
          value={wardCasesData.kpis.escalatedCases}
          status="danger"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Case Categories */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Cases by Category</h3>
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

        {/* Case Trend */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Case Volume Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#3b82f6" name="Cases Reported" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Active Cases Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Users className="w-5 h-5" />
            Active Cases
          </h3>
          <Button variant="outline" size="sm">
            Export Report
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Case ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Days Open</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>SLA</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {wardCasesData.cases.map((caseItem) => (
              <TableRow key={caseItem.id}>
                <TableCell className="font-medium">{caseItem.id}</TableCell>
                <TableCell>
                  <div className="max-w-xs">
                    <div className="font-medium">{caseItem.title}</div>
                    <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {caseItem.location}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{caseItem.category}</Badge>
                </TableCell>
                <TableCell>
                  <Badge className={getPriorityColor(caseItem.priority)}>
                    {caseItem.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(caseItem.status)}>
                    {caseItem.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span
                    className={
                      caseItem.daysOpen > 10
                        ? "text-red-600 font-semibold"
                        : ""
                    }
                  >
                    {caseItem.daysOpen}
                  </span>
                </TableCell>
                <TableCell className="text-sm">
                  {caseItem.assignedTo}
                </TableCell>
                <TableCell className="text-sm">{caseItem.sla}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Case Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {wardCasesData.cases.slice(0, 2).map((caseItem) => (
          <Card key={caseItem.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-sm text-gray-600">
                    {caseItem.id}
                  </span>
                  <Badge className={getStatusColor(caseItem.status)}>
                    {caseItem.status}
                  </Badge>
                  <Badge className={getPriorityColor(caseItem.priority)}>
                    {caseItem.priority}
                  </Badge>
                </div>
                <h4 className="font-semibold text-gray-900">
                  {caseItem.title}
                </h4>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-gray-500 mt-0.5" />
                <div>
                  <div className="text-gray-600">Description</div>
                  <div className="text-gray-900">{caseItem.description}</div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                <div>
                  <div className="text-gray-600">Location</div>
                  <div className="text-gray-900">{caseItem.location}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t">
                <div>
                  <div className="text-gray-600">Reported</div>
                  <div className="font-medium">{caseItem.dateReported}</div>
                </div>
                <div>
                  <div className="text-gray-600">Days Open</div>
                  <div className="font-medium">{caseItem.daysOpen} days</div>
                </div>
                <div>
                  <div className="text-gray-600">Assigned To</div>
                  <div className="font-medium">{caseItem.assignedTo}</div>
                </div>
                <div>
                  <div className="text-gray-600">SLA</div>
                  <div className="font-medium">{caseItem.sla}</div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t flex gap-2">
              <Button size="sm" variant="outline" className="flex-1">
                Update Status
              </Button>
              <Button size="sm" className="flex-1">
                View Full Details
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Geographic Heatmap Placeholder */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Ward Issue Heatmap</h3>
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">
            Interactive map showing issue concentration by zone
          </p>
          <p className="text-sm text-gray-500 mt-1">
            [Geographic visualization would appear here in production]
          </p>
        </div>
      </Card>
    </div>
  );
}
