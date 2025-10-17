import { Sidebar } from "@/components/layout/Sidebar";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function ReportsPage() {
  const projectData = [
    { name: "Project A", progress: 80 },
    { name: "Project B", progress: 60 },
    { name: "Project C", progress: 40 },
    { name: "Project D", progress: 90 },
  ];

  const taskDistribution = [
    { name: "To Do", value: 12 },
    { name: "In Progress", value: 18 },
    { name: "Done", value: 30 },
  ];

  const COLORS = ["#9CA3AF", "#FBBF24", "#34D399"];

  return (
    <div className="flex">
      <Sidebar active="Reports" />
      <div className="flex-1 ml-64">
        <HeaderBar />
        <main className="pt-20 px-8 min-h-screen bg-gray-50">
          <h1 className="text-3xl font-bold mb-6">Reports & Analytics</h1>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Project Progress Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Project Progress Overview</CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={projectData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="progress"
                      fill="#3B82F6"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Task Status Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Task Status Distribution</CardTitle>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={taskDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {taskDistribution.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Average Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-blue-600">68%</p>
                <p className="text-gray-500 text-sm">
                  Across all active projects
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Completed Tasks</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-green-600">30</p>
                <p className="text-gray-500 text-sm">Tasks marked as done</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pending Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-yellow-600">5</p>
                <p className="text-gray-500 text-sm">Awaiting approval</p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
