import {
  FolderKanban,
  Plus,
  Filter,
  TrendingUp,
  AlertCircle,
  CheckCircle,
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
import { Progress } from "../components/ui/progress";
import KPICard from "../components/dashboard/KPICard";
import { projectsData } from "../data/mockData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

export default function Projects() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-schedule":
        return "bg-green-100 text-green-800 border-green-200";
      case "delayed":
        return "bg-red-100 text-red-800 border-red-200";
      case "at-risk":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatCurrency = (amount: number) => {
    return `KES ${(amount / 1000000).toFixed(1)}M`;
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-green-600";
    if (progress >= 50) return "bg-blue-600";
    if (progress >= 30) return "bg-yellow-600";
    return "bg-red-600";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Project & Development Monitoring
          </h1>
          <p className="text-gray-600 mt-1">
            Track ward and county projects, milestones, and contractor
            performance
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Projects"
          value={projectsData.kpis.totalProjects}
          icon={<FolderKanban className="w-7 h-7" />}
          status="info"
        />
        <KPICard
          title="On Schedule"
          value={projectsData.kpis.onSchedule}
          subtitle={`${((projectsData.kpis.onSchedule / projectsData.kpis.totalProjects) * 100).toFixed(0)}% of total`}
          icon={<CheckCircle className="w-7 h-7" />}
          status="success"
        />
        <KPICard
          title="Delayed"
          value={projectsData.kpis.delayed}
          icon={<AlertCircle className="w-7 h-7" />}
          status="danger"
        />
        <KPICard
          title="Avg Progress"
          value={`${projectsData.kpis.avgProgress}%`}
          status="warning"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Milestone Tracking */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Milestone Completion Trend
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

        {/* Project Status Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Project Status Overview</h3>
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
              <div>
                <div className="text-2xl font-bold text-green-700">
                  {projectsData.kpis.onSchedule}
                </div>
                <div className="text-sm text-green-600">On Schedule</div>
              </div>
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div>
                <div className="text-2xl font-bold text-yellow-700">
                  {projectsData.kpis.atRisk}
                </div>
                <div className="text-sm text-yellow-600">At Risk</div>
              </div>
              <AlertCircle className="w-10 h-10 text-yellow-600" />
            </div>
            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
              <div>
                <div className="text-2xl font-bold text-red-700">
                  {projectsData.kpis.delayed}
                </div>
                <div className="text-sm text-red-600">Delayed</div>
              </div>
              <AlertCircle className="w-10 h-10 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Projects Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FolderKanban className="w-5 h-5" />
            Active Projects
          </h3>
          <Button variant="outline" size="sm">
            Export Report
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Inspection Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projectsData.projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.id}</TableCell>
                <TableCell>
                  <div className="max-w-xs">
                    <div className="font-medium">{project.name}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Contractor: {project.contractor}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm">{project.department}</TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">
                      {formatCurrency(project.budget)}
                    </div>
                    <div className="text-xs text-gray-500">
                      Spent: {formatCurrency(project.spent)}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="w-32">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium">
                        {project.progress}%
                      </span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-semibold ${
                        project.inspectionScore >= 80
                          ? "text-green-600"
                          : project.inspectionScore >= 70
                            ? "text-blue-600"
                            : "text-yellow-600"
                      }`}
                    >
                      {project.inspectionScore}
                    </span>
                    <span className="text-xs text-gray-500">/100</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Detailed Project Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projectsData.projects.slice(0, 2).map((project) => (
          <Card key={project.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-sm text-gray-600">
                    {project.id}
                  </span>
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </div>
                <h4 className="font-semibold text-gray-900 text-lg">
                  {project.name}
                </h4>
              </div>
            </div>

            <div className="space-y-4">
              {/* Progress Bar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm font-bold">{project.progress}%</span>
                </div>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${getProgressColor(project.progress)}`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              {/* Budget Progress */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Budget Utilization</span>
                  <span className="text-sm font-bold">
                    {((project.spent / project.budget) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all"
                    style={{
                      width: `${(project.spent / project.budget) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-2 gap-4 pt-3 border-t text-sm">
                <div>
                  <div className="text-gray-600">Department</div>
                  <div className="font-medium">{project.department}</div>
                </div>
                <div>
                  <div className="text-gray-600">Contractor</div>
                  <div className="font-medium">{project.contractor}</div>
                </div>
                <div>
                  <div className="text-gray-600">Start Date</div>
                  <div className="font-medium">{project.startDate}</div>
                </div>
                <div>
                  <div className="text-gray-600">Expected Completion</div>
                  <div className="font-medium">
                    {project.expectedCompletion}
                  </div>
                </div>
                <div>
                  <div className="text-gray-600">Last Inspection</div>
                  <div className="font-medium">{project.lastInspection}</div>
                </div>
                <div>
                  <div className="text-gray-600">Inspection Score</div>
                  <div className="font-semibold text-lg">
                    {project.inspectionScore}/100
                  </div>
                </div>
              </div>

              {project.delayReason && (
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                  <div className="text-xs font-medium text-yellow-800 mb-1">
                    DELAY REASON:
                  </div>
                  <div className="text-sm text-yellow-900">
                    {project.delayReason}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t flex gap-2">
              <Button size="sm" variant="outline" className="flex-1">
                View Timeline
              </Button>
              <Button size="sm" className="flex-1">
                Full Details
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
