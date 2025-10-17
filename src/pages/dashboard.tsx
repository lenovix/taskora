import { Sidebar } from "@/components/layout/Sidebar";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Clock, Users, FolderKanban } from "lucide-react";

export default function DashboardPage() {
  const summary = {
    projects: 5,
    tasks: 24,
    completed: 16,
    team: 8,
  };

  const activeTasks = [
    {
      id: 1,
      title: "Fix login bug",
      project: "Web Platform",
      status: "inprogress",
    },
    {
      id: 2,
      title: "Design mobile mockups",
      project: "App Design",
      status: "todo",
    },
    {
      id: 3,
      title: "Deploy API v2",
      project: "Taskora Backend",
      status: "done",
    },
  ];

  const recentProjects = [
    { id: 1, name: "Website Redesign", progress: 70 },
    { id: 2, name: "Mobile App", progress: 35 },
    { id: 3, name: "Taskora Dashboard", progress: 90 },
  ];

  const statusColor = {
    todo: "bg-gray-100 text-gray-700",
    inprogress: "bg-yellow-100 text-yellow-700",
    done: "bg-green-100 text-green-700",
  };

  const statusIcon = {
    todo: <Clock className="w-4 h-4 text-gray-600" />,
    inprogress: <Clock className="w-4 h-4 text-yellow-600 animate-pulse" />,
    done: <CheckCircle className="w-4 h-4 text-green-600" />,
  };

  return (
    <div className="flex">
      <Sidebar active="Dashboard" />
      <div className="flex-1 ml-64">
        <HeaderBar />
        <main className="pt-20 px-8 min-h-screen bg-gray-50">
          <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

          {/* --- SUMMARY CARDS --- */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            <Card>
              <CardContent className="p-6 text-center">
                <FolderKanban
                  className="mx-auto mb-3 text-blue-600"
                  size={28}
                />
                <h3 className="text-lg font-semibold">{summary.projects}</h3>
                <p className="text-sm text-gray-600">Projects</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="mx-auto mb-3 text-yellow-600" size={28} />
                <h3 className="text-lg font-semibold">{summary.tasks}</h3>
                <p className="text-sm text-gray-600">Active Tasks</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <CheckCircle
                  className="mx-auto mb-3 text-green-600"
                  size={28}
                />
                <h3 className="text-lg font-semibold">{summary.completed}</h3>
                <p className="text-sm text-gray-600">Completed</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="mx-auto mb-3 text-purple-600" size={28} />
                <h3 className="text-lg font-semibold">{summary.team}</h3>
                <p className="text-sm text-gray-600">Team Members</p>
              </CardContent>
            </Card>
          </div>

          {/* --- RECENT PROJECTS --- */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <Card className="xl:col-span-2">
              <CardHeader>
                <CardTitle>Recent Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentProjects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium text-gray-800">
                          {proj.name}
                        </span>
                        <span className="text-sm text-gray-600">
                          {proj.progress}%
                        </span>
                      </div>
                      <Progress value={proj.progress} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* --- ACTIVE TASKS --- */}
            <Card>
              <CardHeader>
                <CardTitle>Active Tasks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeTasks.map((task) => (
                    <div
                      key={task.id}
                      className="border-b pb-3 last:border-none"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-800 flex items-center gap-2">
                          {statusIcon[task.status]}
                          {task.title}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">{task.project}</p>
                      <span
                        className={`inline-block px-2 py-1 mt-1 text-xs rounded-full ${
                          statusColor[task.status]
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
