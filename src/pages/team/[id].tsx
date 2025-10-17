import { useRouter } from "next/router";
import { Sidebar } from "@/components/layout/Sidebar";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, Clock, Circle } from "lucide-react";

export default function TeamDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  // Dummy data untuk contoh
  const member = {
    id,
    name: "Alice Johnson",
    role: "Project Manager",
    avatar: "https://i.pravatar.cc/150?img=11",
    online: true,
    email: "alice.johnson@example.com",
    joined: "2024-03-10",
    progress: 80,
  };

  const tasks = [
    {
      id: 1,
      title: "Plan homepage redesign",
      status: "done",
      project: "Website Redesign",
    },
    {
      id: 2,
      title: "Coordinate with UI/UX team",
      status: "inprogress",
      project: "Mobile App",
    },
    {
      id: 3,
      title: "Review sprint backlog",
      status: "todo",
      project: "Taskora Platform",
    },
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
      <Sidebar active="Team" />
      <div className="flex-1 ml-64">
        <HeaderBar />
        <main className="pt-20 px-8 min-h-screen bg-gray-50">
          {/* HEADER */}
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
            <h1 className="text-3xl font-bold">Team Member Detail</h1>
          </div>

          {/* PROFILE CARD */}
          <Card className="mb-8">
            <CardContent className="p-6 flex items-center gap-6">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-24 h-24 rounded-full object-cover border"
              />
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-gray-900">
                  {member.name}
                </h2>
                <p className="text-gray-600">{member.role}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Circle
                    className={`w-3 h-3 ${
                      member.online ? "fill-green-500" : "fill-gray-400"
                    }`}
                  />
                  <span
                    className={`text-sm ${
                      member.online ? "text-green-700" : "text-gray-500"
                    }`}
                  >
                    {member.online ? "Online" : "Offline"}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-3">📧 {member.email}</p>
                <p className="text-sm text-gray-500">Joined: {member.joined}</p>
              </div>

              <div className="w-1/3">
                <span className="block text-sm font-medium text-gray-600 mb-1">
                  Overall Performance
                </span>
                <Progress value={member.progress} />
                <p className="text-sm text-gray-500 mt-2">
                  {member.progress}% completed
                </p>
              </div>
            </CardContent>
          </Card>

          {/* TASK LIST */}
          <h2 className="text-xl font-semibold mb-4">Assigned Tasks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {tasks.map((task) => (
              <Card key={task.id} className="hover:shadow-md transition">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {statusIcon[task.status]}
                    {task.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <span
                    className={`inline-block px-3 py-1 text-sm rounded-full ${
                      statusColor[task.status]
                    }`}
                  >
                    {task.status}
                  </span>
                  <p className="text-sm text-gray-600 mt-3">
                    Project: <span className="font-medium">{task.project}</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
