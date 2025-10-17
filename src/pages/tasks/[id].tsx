import { useRouter } from "next/router";
import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, User, Send } from "lucide-react";
import clsx from "clsx";

interface Comment {
  id: number;
  user: string;
  avatar: string;
  message: string;
  time: string;
}

export default function TaskDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  // Dummy data untuk task
  const [task, setTask] = useState({
    id,
    title: "Redesign Hero Section",
    project: "Website Redesign",
    description:
      "This task involves redesigning the landing page hero section, updating copywriting, and optimizing images for better performance.",
    status: "inprogress",
    progress: 50,
    assignee: "Alice",
    deadline: "2025-10-28",
  });

  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      user: "Bob",
      avatar: "https://i.pravatar.cc/40?img=1",
      message: "I've updated the layout file. Please review it.",
      time: "2 hours ago",
    },
    {
      id: 2,
      user: "Charlie",
      avatar: "https://i.pravatar.cc/40?img=2",
      message: "Will work on animations next.",
      time: "1 hour ago",
    },
  ]);

  const [newComment, setNewComment] = useState("");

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

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    const newEntry: Comment = {
      id: Date.now(),
      user: "You",
      avatar: "https://i.pravatar.cc/40?img=5",
      message: newComment,
      time: "Just now",
    };
    setComments([...comments, newEntry]);
    setNewComment("");
  };

  return (
    <div className="flex">
      <Sidebar active="Projects" />
      <div className="flex-1 ml-64">
        <HeaderBar />
        <main className="pt-20 px-8 min-h-screen bg-gray-50">
          {/* HEADER */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">{task.title}</h1>
              <p className="text-gray-600 text-sm">
                Part of project:{" "}
                <span className="font-medium">{task.project}</span>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={clsx(
                  "px-3 py-1 rounded-full text-sm flex items-center gap-1",
                  statusColor[task.status as keyof typeof statusColor]
                )}
              >
                {statusIcon[task.status as keyof typeof statusIcon]}
                {task.status === "inprogress"
                  ? "In Progress"
                  : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
              </span>
              {task.status !== "done" && (
                <Button
                  size="sm"
                  onClick={() =>
                    setTask({ ...task, status: "done", progress: 100 })
                  }
                >
                  Mark as Done
                </Button>
              )}
            </div>
          </div>

          {/* TASK DETAILS */}
          <Card className="mb-8">
            <CardContent className="p-6 space-y-4">
              <p className="text-gray-700">{task.description}</p>

              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{task.progress}%</span>
                </div>
                <Progress value={task.progress} />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-600">
                <p>
                  <b>Assigned to:</b> {task.assignee}
                </p>
                <p>
                  <b>Deadline:</b> {task.deadline}
                </p>
                <p className="flex items-center gap-1">
                  <User className="w-4 h-4" /> Owner: Alice
                </p>
              </div>
            </CardContent>
          </Card>

          {/* COMMENTS SECTION */}
          <Card>
            <CardHeader>
              <CardTitle>Comments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-5 mb-6">
                {comments.map((c) => (
                  <div key={c.id} className="flex items-start gap-3">
                    <img
                      src={c.avatar}
                      alt={c.user}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="bg-gray-100 p-3 rounded-lg w-full">
                      <p className="text-sm font-medium">{c.user}</p>
                      <p className="text-sm text-gray-700">{c.message}</p>
                      <span className="text-xs text-gray-400">{c.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <textarea
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none resize-none"
                  rows={2}
                ></textarea>
                <Button
                  onClick={handleAddComment}
                  className="flex items-center gap-2"
                >
                  <Send className="w-4 h-4" /> Send
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
