import { useRouter } from "next/router";
import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  PlusCircle,
  CheckCircle,
  Clock,
  XCircle,
  ListFilter,
} from "lucide-react";
import clsx from "clsx";

interface Task {
  id: number;
  title: string;
  status: "todo" | "inprogress" | "done";
  assignee?: string;
}

export default function ProjectDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const [project] = useState({
    id,
    name: "Website Redesign",
    description: "Update landing page and improve performance",
    progress: 70,
    deadline: "2025-11-01",
  });

  const [tasks] = useState<Task[]>([
    {
      id: 1,
      title: "Create new hero section",
      status: "done",
      assignee: "Alice",
    },
    {
      id: 2,
      title: "Refactor CSS modules",
      status: "inprogress",
      assignee: "Bob",
    },
    { id: 3, title: "Add animations", status: "todo", assignee: "Charlie" },
  ]);

  const [filter, setFilter] = useState<"all" | "todo" | "inprogress" | "done">(
    "all"
  );

  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const statusColor = {
    todo: "bg-gray-100 text-gray-700",
    inprogress: "bg-yellow-100 text-yellow-700",
    done: "bg-green-100 text-green-700",
  };

  const statusIcon = {
    todo: <Clock className="w-4 h-4 text-gray-500" />,
    inprogress: <Clock className="w-4 h-4 text-yellow-600 animate-pulse" />,
    done: <CheckCircle className="w-4 h-4 text-green-600" />,
  };

  return (
    <div className="flex">
      <Sidebar active="Projects" />
      <div className="flex-1 ml-64">
        <HeaderBar />
        <main className="pt-20 px-8 min-h-screen bg-gray-50">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">{project.name}</h1>
              <p className="text-gray-600">{project.description}</p>
            </div>
            <Button className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              Add Task
            </Button>
          </div>

          {/* Project Progress */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-700">
                  Project Progress
                </span>
                <span className="text-sm text-gray-600">
                  {project.progress}%
                </span>
              </div>
              <Progress value={project.progress} />
              <p className="text-sm text-gray-500 mt-2">
                Deadline: <b>{project.deadline}</b>
              </p>
            </CardContent>
          </Card>

          {/* Task Section */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Tasks</h2>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilter("all")}
                className={clsx(
                  filter === "all" && "bg-gray-200 font-semibold"
                )}
              >
                <ListFilter className="w-4 h-4 mr-1" /> All
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilter("todo")}
                className={clsx(
                  filter === "todo" && "bg-gray-200 font-semibold"
                )}
              >
                Todo
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilter("inprogress")}
                className={clsx(
                  filter === "inprogress" && "bg-gray-200 font-semibold"
                )}
              >
                In Progress
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilter("done")}
                className={clsx(
                  filter === "done" && "bg-gray-200 font-semibold"
                )}
              >
                Done
              </Button>
            </div>
          </div>

          {/* Task Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <Card
                  key={task.id}
                  className="hover:shadow-lg transition border-gray-200"
                >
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
                      {task.status === "inprogress"
                        ? "In Progress"
                        : task.status.charAt(0).toUpperCase() +
                          task.status.slice(1)}
                    </span>
                    <p className="text-sm text-gray-600 mt-3">
                      Assigned to:{" "}
                      <span className="font-medium">
                        {task.assignee || "Unassigned"}
                      </span>
                    </p>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center text-gray-500 col-span-full py-10 border border-dashed rounded-xl bg-white">
                <XCircle className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                No tasks found for this filter
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
