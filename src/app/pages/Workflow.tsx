import {
  Workflow as WorkflowIcon,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  FileCheck,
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
import { workflowData } from "../data/mockData";

export default function Workflow() {
  const getUrgencyColor = (urgency: string) => {
    switch (urgency.toLowerCase()) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200";
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "normal":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "scheduled":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "in-progress":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "pending":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "upcoming":
        return "bg-purple-100 text-purple-800 border-purple-200";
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
            Administrative Workflow Management
          </h1>
          <p className="text-gray-600 mt-1">
            Manage approvals, tasks, meetings, and internal office workflows
          </p>
        </div>
        <Button>Create New Task</Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Avg Approval Time"
          value={`${workflowData.kpis.avgApprovalTime} days`}
          icon={<Clock className="w-7 h-7" />}
          status="info"
        />
        <KPICard
          title="Task Completion Rate"
          value={`${workflowData.kpis.taskCompletionRate}%`}
          icon={<CheckCircle className="w-7 h-7" />}
          status="success"
        />
        <KPICard
          title="Meeting Attendance"
          value={`${workflowData.kpis.meetingAttendance}%`}
          icon={<Calendar className="w-7 h-7" />}
          status="success"
        />
        <KPICard
          title="Pending Items"
          value={workflowData.kpis.pendingItems}
          icon={<AlertCircle className="w-7 h-7" />}
          status="warning"
        />
      </div>

      {/* Pending Approvals */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileCheck className="w-5 h-5 text-orange-600" />
          <h3 className="text-lg font-semibold">Pending Approvals</h3>
          <Badge className="ml-2 bg-orange-100 text-orange-800">
            {workflowData.pendingApprovals.length} items
          </Badge>
        </div>
        <div className="space-y-3">
          {workflowData.pendingApprovals.map((approval) => (
            <div
              key={approval.id}
              className="p-4 bg-orange-50 border-2 border-orange-200 rounded-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-sm text-gray-600">
                      {approval.id}
                    </span>
                    <Badge className={getUrgencyColor(approval.urgency)}>
                      {approval.urgency}
                    </Badge>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {approval.type}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>From: {approval.from}</span>
                    <span>•</span>
                    <span>Submitted: {approval.date}</span>
                    <span>•</span>
                    <span
                      className={
                        approval.daysWaiting > 3
                          ? "text-red-600 font-semibold"
                          : ""
                      }
                    >
                      Waiting: {approval.daysWaiting} days
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Reject
                  </Button>
                  <Button size="sm">Approve</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Tasks */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <WorkflowIcon className="w-5 h-5" />
            Active Tasks
          </h3>
          <Button variant="outline" size="sm">
            View All Tasks
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Task ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {workflowData.tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell className="font-medium">{task.id}</TableCell>
                <TableCell>
                  <div className="max-w-xs font-medium">{task.title}</div>
                </TableCell>
                <TableCell>{task.assignedTo}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span>{task.deadline}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(task.status)}>
                    {task.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Meetings */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold">Upcoming Meetings</h3>
        </div>
        <div className="space-y-4">
          {workflowData.meetings.map((meeting) => (
            <div
              key={meeting.id}
              className="p-4 bg-blue-50 border border-blue-200 rounded-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {meeting.title}
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Date & Time:</span>
                      <div className="font-medium">
                        {meeting.date} at {meeting.time}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">Venue:</span>
                      <div className="font-medium">{meeting.venue}</div>
                    </div>
                  </div>
                  <Badge className={`mt-2 ${getStatusColor(meeting.status)}`}>
                    {meeting.status}
                  </Badge>
                </div>
                <div className="flex flex-col gap-2">
                  <Button size="sm" variant="outline">
                    View Agenda
                  </Button>
                  <Button size="sm">Add to Calendar</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Workflow Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Approval Pipeline</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <span className="text-sm font-medium">Awaiting Review</span>
              <span className="text-xl font-bold text-yellow-700">
                {workflowData.pendingApprovals.length}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-sm font-medium">Under Review</span>
              <span className="text-xl font-bold text-blue-700">3</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium">Approved This Week</span>
              <span className="text-xl font-bold text-green-700">12</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Task Distribution</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <span className="text-sm font-medium">High Priority</span>
              <span className="text-xl font-bold text-red-700">2</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <span className="text-sm font-medium">Medium Priority</span>
              <span className="text-xl font-bold text-yellow-700">1</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium">Low Priority</span>
              <span className="text-xl font-bold text-gray-700">0</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">This Week</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <span className="text-sm font-medium">Meetings Scheduled</span>
              <span className="text-xl font-bold text-purple-700">
                {workflowData.meetings.length}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium">Tasks Completed</span>
              <span className="text-xl font-bold text-green-700">8</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-sm font-medium">Documents Processed</span>
              <span className="text-xl font-bold text-blue-700">24</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
