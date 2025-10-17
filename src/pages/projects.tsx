import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PlusCircle } from "lucide-react";

interface Project {
  id: number;
  name: string;
  description?: string;
  progress: number;
  deadline?: string;
}

export default function ProjectsPage() {
  const [projects] = useState<Project[]>([
    {
      id: 1,
      name: "Website Redesign",
      description: "Update landing page",
      progress: 70,
      deadline: "2025-11-01",
    },
    {
      id: 2,
      name: "Mobile App",
      description: "Taskora mobile version",
      progress: 35,
      deadline: "2025-12-15",
    },
  ]);

  return (
    <div className="flex">
      <Sidebar active="Projects" />
      <div className="flex-1 ml-64">
        <HeaderBar />
        <main className="pt-20 px-8 min-h-screen bg-gray-50">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Projects</h1>
            <Button className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              New Project
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.map((p) => (
              <Card key={p.id} className="hover:shadow-lg transition">
                <CardHeader>
                  <CardTitle>{p.name}</CardTitle>
                  <p className="text-sm text-gray-500">{p.description}</p>
                </CardHeader>
                <CardContent>
                  <Progress value={p.progress} className="mb-3" />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{p.progress}% Complete</span>
                    <span>Deadline: {p.deadline}</span>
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
