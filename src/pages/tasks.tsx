import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PlusCircle, CheckCircle, Clock, Filter, XCircle } from "lucide-react";
import clsx from "clsx";

interface Task {
  id: number;
  title: string;
  project: string;
  assignee: string;
  status: "todo" | "inprogress" | "done";
  progress: number;
}

export default function TasksPage() {
  const [filter, setFilter] = useState<"all" | "todo" | "inprogress" | "done">(
    "all"
  );

  const tasks: Task[] = [
    {
      id: 1,
      title: "Fix navbar bug",
      project: "Web Platform",
      assignee: "Alice",
      status: "inprogress",
      progress: 60,
    },
    {
      id: 2,
      title: "Update user model",
      project: "API v2",
      assignee: "Bob",
      status: "todo",
      progress: 0,
    },
    {
      id: 3,
      title: "UI polish login page",
      project: "Web Platform",
      assignee: "Charlie",
      status: "done",
      progress: 100,
    },
    {
      id: 4,
      title: "Create loading animation",
      project: "Taskora Mobile",
      assignee: "David",
      status: "todo",
      progress: 0,
    },
    {
      id: 5,
      title: "Integrate notifications",
      project: "Taskora Core",
      assignee: "Alice",
      status: "inprogress",
      progress: 45,
    },
  ];

  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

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
      <Sidebar active="Tasks" />
      <div className="flex-1 ml-64">
        <HeaderBar />
        <main className="pt-20 px-8 min-h-screen bg-gray-50">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Tasks</h1>
            <Button className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              New Task
            </Button>
          </div>

          {/* FILTER BAR */}
          <div className="flex items-center gap-4 mb-6">
            <Filter className="text-gray-500" size={18} />
            {(["all", "todo", "inprogress", "done"] as const).map((f) => (
              <Button
                key={f}
                variant={filter === f ? "primary" : "outline"}
                onClick={() => setFilter(f)}
                className={clsx(
                  "capitalize",
                  filter === f && "bg-blue-600 text-white hover:bg-blue-700"
                )}
              >
                {f}
              </Button>
            ))}
          </div>

          {/* TASK GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredTasks.map((task) => (
              <Card key={task.id} className="hover:shadow-lg transition">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {statusIcon[task.status]}
                    {task.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-2">
                    Project: <span className="font-medium">{task.project}</span>
                  </p>
                  <p className="text-sm text-gray-600 mb-3">
                    Assignee:{" "}
                    <span className="font-medium">{task.assignee}</span>
                  </p>
                  <Progress value={task.progress} className="mb-2" />
                  <div className="flex justify-between items-center">
                    <span
                      className={`inline-block px-3 py-1 text-sm rounded-full ${
                        statusColor[task.status]
                      }`}
                    >
                      {task.status}
                    </span>
                    <span className="text-sm text-gray-500">
                      {task.progress}%
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
