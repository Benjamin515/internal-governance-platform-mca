import {
  TrendingUp,
  AlertCircle,
  Users,
  BarChart3,
  Brain,
  Target,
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
import { analyticsData } from "../data/mockData";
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
  ComposedChart,
  Area,
} from "recharts";

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Intelligence & Analytics
          </h1>
          <p className="text-gray-600 mt-1">
            Advanced insights, predictive analytics, and performance intelligence
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <BarChart3 className="w-4 h-4 mr-2" />
            Export Analytics
          </Button>
          <Button>
            <Target className="w-4 h-4 mr-2" />
            Run Simulation
          </Button>
        </div>
      </div>

      {/* Predictive Insights */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-semibold">Predictive Insights</h3>
          <Badge className="bg-purple-100 text-purple-800">AI-Powered</Badge>
        </div>
        <div className="space-y-4">
          {analyticsData.predictiveInsights.map((insight) => (
            <div
              key={insight.id}
              className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-sm text-gray-600">
                      {insight.id}
                    </span>
                    <Badge variant="outline">{insight.category}</Badge>
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-gray-600">Confidence:</span>
                      <span className="font-bold text-purple-700">
                        {insight.confidence}%
                      </span>
                    </div>
                  </div>
                  <div className="font-semibold text-gray-900 mb-2">
                    {insight.insight}
                  </div>
                  <div className="bg-white bg-opacity-70 p-3 rounded border border-purple-200">
                    <div className="text-xs font-medium text-purple-700 mb-1">
                      💡 RECOMMENDED ACTION:
                    </div>
                    <div className="text-sm text-gray-800">
                      {insight.recommendation}
                    </div>
                  </div>
                </div>
                <div className="ml-4">
                  <div className="w-20 h-20 rounded-full border-4 border-purple-300 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-700">
                        {insight.confidence}
                      </div>
                      <div className="text-xs text-gray-600">%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Ward Issues Trend Analysis */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Ward Issues Trend Analysis
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={analyticsData.trendAnalysis.wardIssues}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#3b82f6"
              strokeWidth={3}
              name="Issue Count"
              dot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <div className="text-sm text-gray-700">
            <strong>Analysis:</strong> Ward issues show seasonal variation with
            peaks in October and January. Average monthly cases: 43.7
          </div>
        </div>
      </Card>

      {/* Legislative Activity Correlation */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">
          Legislative Activity Pattern
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={analyticsData.trendAnalysis.legislativeActivity}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="bills" fill="#10b981" name="Bills" />
            <Bar dataKey="motions" fill="#f59e0b" name="Motions" />
            <Line
              type="monotone"
              dataKey="motions"
              stroke="#ef4444"
              strokeWidth={2}
              name="Motion Trend"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </Card>

      {/* Department Responsiveness */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Users className="w-5 h-5" />
            Department Responsiveness Index
          </h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Department</TableHead>
              <TableHead>Avg Response Time</TableHead>
              <TableHead>Performance Score</TableHead>
              <TableHead>Rating</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {analyticsData.departmentResponsiveness.map((dept) => (
              <TableRow key={dept.department}>
                <TableCell className="font-medium">{dept.department}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span>{dept.avgResponseTime} days</span>
                    {dept.avgResponseTime < 5 && (
                      <Badge className="bg-green-100 text-green-800">Fast</Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 transition-all"
                        style={{ width: `${dept.score}%` }}
                      />
                    </div>
                    <span className="font-medium text-sm">{dept.score}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    className={
                      dept.score >= 85
                        ? "bg-green-100 text-green-800"
                        : dept.score >= 70
                          ? "bg-blue-100 text-blue-800"
                          : "bg-yellow-100 text-yellow-800"
                    }
                  >
                    {dept.score >= 85
                      ? "Excellent"
                      : dept.score >= 70
                        ? "Good"
                        : "Fair"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Contractor Performance */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">
          Contractor Performance Analysis
        </h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Contractor</TableHead>
              <TableHead>Projects Completed</TableHead>
              <TableHead>Avg Score</TableHead>
              <TableHead>Reliability</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {analyticsData.contractorPerformance.map((contractor) => (
              <TableRow key={contractor.contractor}>
                <TableCell className="font-medium">
                  {contractor.contractor}
                </TableCell>
                <TableCell>{contractor.projects}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-600 transition-all"
                        style={{ width: `${contractor.avgScore}%` }}
                      />
                    </div>
                    <span className="font-medium text-sm">
                      {contractor.avgScore}/100
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    className={
                      contractor.reliability === "Excellent"
                        ? "bg-green-100 text-green-800"
                        : contractor.reliability === "Good"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-yellow-100 text-yellow-800"
                    }
                  >
                    {contractor.reliability}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Key Performance Indicators Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Issue-Budget Alignment</h3>
          <div className="space-y-3">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-sm text-gray-600">High Correlation</div>
              <div className="text-2xl font-bold text-green-700">87%</div>
              <div className="text-xs text-gray-600 mt-1">
                Ward issues align with budget allocations
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Predictive Accuracy (90 days)
          </h3>
          <div className="space-y-3">
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-sm text-gray-600">Model Performance</div>
              <div className="text-2xl font-bold text-purple-700">84%</div>
              <div className="text-xs text-gray-600 mt-1">
                Historical prediction accuracy
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Policy Impact Score</h3>
          <div className="space-y-3">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-sm text-gray-600">Legislative Impact</div>
              <div className="text-2xl font-bold text-blue-700">78</div>
              <div className="text-xs text-gray-600 mt-1">
                Based on implementation success rate
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Advanced Analytics Tools */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Advanced Analytics Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="h-24 flex-col">
            <Target className="w-8 h-8 mb-2 text-blue-600" />
            <span>Budget Scenario Modeling</span>
          </Button>
          <Button variant="outline" className="h-24 flex-col">
            <TrendingUp className="w-8 h-8 mb-2 text-green-600" />
            <span>Resource Allocation Optimizer</span>
          </Button>
          <Button variant="outline" className="h-24 flex-col">
            <AlertCircle className="w-8 h-8 mb-2 text-orange-600" />
            <span>Risk Assessment Matrix</span>
          </Button>
          <Button variant="outline" className="h-24 flex-col">
            <Brain className="w-8 h-8 mb-2 text-purple-600" />
            <span>Impact Prediction Engine</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
