import {
  Shield,
  Clock,
  AlertTriangle,
  CheckCircle,
  FileText,
  Calendar,
} from "lucide-react";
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
import { complianceData } from "../data/mockData";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"];

export default function Compliance() {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "resolved":
        return "bg-green-100 text-green-800 border-green-200";
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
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

  const complianceChartData = [
    {
      category: "Statutory Deadlines",
      score: complianceData.complianceStatus.statutoryDeadlinesMet,
    },
    {
      category: "Assembly Requirements",
      score: complianceData.complianceStatus.assemblyRequirements,
    },
    {
      category: "Committee Reporting",
      score: complianceData.complianceStatus.committeeReporting,
    },
    {
      category: "Financial Oversight",
      score: complianceData.complianceStatus.financialOversight,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Compliance & Audit Module
          </h1>
          <p className="text-gray-600 mt-1">
            Track statutory obligations, audit findings, and maintain compliance
            records
          </p>
        </div>
        <Button>
          <FileText className="w-4 h-4 mr-2" />
          Generate Compliance Report
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Statutory Deadlines Met"
          value={`${complianceData.complianceStatus.statutoryDeadlinesMet}%`}
          icon={<CheckCircle className="w-7 h-7" />}
          status="success"
        />
        <KPICard
          title="Assembly Requirements"
          value={`${complianceData.complianceStatus.assemblyRequirements}%`}
          icon={<Shield className="w-7 h-7" />}
          status="success"
        />
        <KPICard
          title="Committee Reporting"
          value={`${complianceData.complianceStatus.committeeReporting}%`}
          icon={<FileText className="w-7 h-7" />}
          status="warning"
        />
        <KPICard
          title="Financial Oversight"
          value={`${complianceData.complianceStatus.financialOversight}%`}
          icon={<CheckCircle className="w-7 h-7" />}
          status="success"
        />
      </div>

      {/* Compliance Score Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Compliance Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={complianceChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" angle={-15} textAnchor="end" height={80} />
            <YAxis domain={[0, 100]} />
            <Tooltip formatter={(value: number) => `${value}%`} />
            <Legend />
            <Bar dataKey="score" name="Compliance Score (%)" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Upcoming Deadlines */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-orange-600" />
          <h3 className="text-lg font-semibold">Upcoming Compliance Deadlines</h3>
        </div>
        <div className="space-y-3">
          {complianceData.upcomingDeadlines.map((deadline) => (
            <div
              key={deadline.id}
              className={`p-4 rounded-lg border-2 ${
                deadline.daysLeft <= 7
                  ? "bg-red-50 border-red-300"
                  : deadline.daysLeft <= 14
                    ? "bg-yellow-50 border-yellow-300"
                    : "bg-blue-50 border-blue-300"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-sm text-gray-600">
                      {deadline.id}
                    </span>
                    <Badge className={getPriorityColor(deadline.priority)}>
                      {deadline.priority}
                    </Badge>
                    <Badge className={getStatusColor(deadline.status)}>
                      {deadline.status}
                    </Badge>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {deadline.item}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Due: {deadline.deadline}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-3xl font-bold ${
                      deadline.daysLeft <= 7
                        ? "text-red-600"
                        : deadline.daysLeft <= 14
                          ? "text-yellow-600"
                          : "text-blue-600"
                    }`}
                  >
                    {deadline.daysLeft}
                  </div>
                  <div className="text-xs text-gray-600">days left</div>
                  <Button size="sm" variant="outline" className="mt-2">
                    Start Task
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Audit Findings */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Audit Findings & Resolutions
          </h3>
          <Button variant="outline" size="sm">
            View All Findings
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Finding ID</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date Raised</TableHead>
              <TableHead>Resolution Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {complianceData.auditFindings.map((finding) => (
              <TableRow key={finding.id}>
                <TableCell className="font-medium">{finding.id}</TableCell>
                <TableCell>
                  <div className="max-w-sm">{finding.finding}</div>
                </TableCell>
                <TableCell>
                  <Badge
                    className={
                      finding.severity === "high"
                        ? "bg-red-100 text-red-800"
                        : finding.severity === "medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-800"
                    }
                  >
                    {finding.severity}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(finding.status)}>
                    {finding.status}
                  </Badge>
                </TableCell>
                <TableCell>{finding.dateRaised}</TableCell>
                <TableCell>
                  {finding.dateResolved || (
                    <span className="text-gray-400">Pending</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Activity Log */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Recent Activity Log
        </h3>
        <div className="space-y-2">
          {complianceData.activityLog.map((log, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium text-gray-900 truncate">
                    {log.action}
                  </div>
                  <div className="text-xs text-gray-500 whitespace-nowrap">
                    {log.timestamp}
                  </div>
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {log.user} • {log.module}
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" size="sm" className="w-full mt-4">
          Load More Activity
        </Button>
      </Card>

      {/* Compliance Calendar */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Compliance Calendar Overview
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="text-xs font-medium text-red-600 mb-2">
              CRITICAL (≤7 days)
            </div>
            <div className="text-2xl font-bold text-red-700">
              {complianceData.upcomingDeadlines.filter((d) => d.daysLeft <= 7).length}
            </div>
            <div className="text-sm text-red-600 mt-1">items due soon</div>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="text-xs font-medium text-yellow-600 mb-2">
              WARNING (8-14 days)
            </div>
            <div className="text-2xl font-bold text-yellow-700">
              {
                complianceData.upcomingDeadlines.filter(
                  (d) => d.daysLeft > 7 && d.daysLeft <= 14
                ).length
              }
            </div>
            <div className="text-sm text-yellow-600 mt-1">
              items need attention
            </div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-xs font-medium text-blue-600 mb-2">
              SCHEDULED (&gt;14 days)
            </div>
            <div className="text-2xl font-bold text-blue-700">
              {complianceData.upcomingDeadlines.filter((d) => d.daysLeft > 14).length}
            </div>
            <div className="text-sm text-blue-600 mt-1">items planned</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
