import { FileText, Plus, Filter, TrendingUp } from "lucide-react";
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
import { legislativeData } from "../data/mockData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const chartData = [
  { month: "Aug", bills: 2, motions: 4 },
  { month: "Sep", bills: 1, motions: 3 },
  { month: "Oct", bills: 3, motions: 5 },
  { month: "Nov", bills: 2, motions: 6 },
  { month: "Dec", bills: 1, motions: 2 },
  { month: "Jan", bills: 3, motions: 4 },
  { month: "Feb", bills: 2, motions: 8 },
];

export default function Legislative() {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "passed":
        return "bg-green-100 text-green-800 border-green-200";
      case "committee review":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "first reading":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "pending vote":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "approved":
        return "bg-green-100 text-green-800 border-green-200";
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
            Legislative Module
          </h1>
          <p className="text-gray-600 mt-1">
            Track bills, motions, committee activities, and voting records
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Bill/Motion
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Bills Introduced"
          value={legislativeData.kpis.billsIntroduced}
          status="success"
        />
        <KPICard
          title="Motions Sponsored"
          value={legislativeData.kpis.motionsSponsored}
          status="info"
        />
        <KPICard
          title="Committee Participation"
          value={`${legislativeData.kpis.committeeParticipation}%`}
          status="success"
        />
        <KPICard
          title="Oversight Actions"
          value={legislativeData.kpis.oversightActions}
          status="warning"
        />
        <KPICard
          title="Voting Attendance"
          value={`${legislativeData.kpis.votingAttendance}%`}
          status="success"
        />
      </div>

      {/* Legislative Activity Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Legislative Activity Trend
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="bills" fill="#3b82f6" name="Bills" />
            <Bar dataKey="motions" fill="#10b981" name="Motions" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Bills Section */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Active Bills
          </h3>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Bill ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Sponsor</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Deadline</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {legislativeData.bills.map((bill) => (
              <TableRow key={bill.id}>
                <TableCell className="font-medium">{bill.id}</TableCell>
                <TableCell>
                  <div className="max-w-xs">
                    <div className="font-medium">{bill.title}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Introduced: {bill.dateIntroduced}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{bill.sponsor}</TableCell>
                <TableCell>{bill.stage}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(bill.status)}>
                    {bill.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={getPriorityColor(bill.priority)}>
                    {bill.priority}
                  </Badge>
                </TableCell>
                <TableCell>{bill.deadline}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Motions Section */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Active Motions</h3>
        </div>
        <div className="space-y-4">
          {legislativeData.motions.map((motion) => (
            <div
              key={motion.id}
              className="p-4 bg-gray-50 rounded-lg border border-gray-200"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-gray-600">
                      {motion.id}
                    </span>
                    <Badge className={getStatusColor(motion.status)}>
                      {motion.status}
                    </Badge>
                    <Badge variant="outline">{motion.category}</Badge>
                  </div>
                  <h4 className="font-semibold text-gray-900 mt-2">
                    {motion.title}
                  </h4>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <span>Sponsor: {motion.sponsor}</span>
                    <span>•</span>
                    <span>Submitted: {motion.dateSubmitted}</span>
                    <span>•</span>
                    <span>
                      Supporters: {motion.supportingMCAs} MCAs
                    </span>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Committee Activity */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Committee Assignments</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-gray-900">
              Budget & Appropriations
            </h4>
            <div className="text-sm text-gray-600 mt-2">
              <div>Role: Member</div>
              <div>Meetings: 8/10 attended</div>
              <div>Reports: 3 submitted</div>
            </div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h4 className="font-semibold text-gray-900">Education & Health</h4>
            <div className="text-sm text-gray-600 mt-2">
              <div>Role: Vice Chair</div>
              <div>Meetings: 10/10 attended</div>
              <div>Reports: 5 submitted</div>
            </div>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <h4 className="font-semibold text-gray-900">Roads & Transport</h4>
            <div className="text-sm text-gray-600 mt-2">
              <div>Role: Member</div>
              <div>Meetings: 7/9 attended</div>
              <div>Reports: 2 submitted</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
