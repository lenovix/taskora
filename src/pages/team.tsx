import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, CheckCircle, Clock, Circle, Search } from "lucide-react";

interface Member {
  id: number;
  name: string;
  role: string;
  avatar: string;
  online: boolean;
  tasksInProgress: number;
  tasksDone: number;
}

export default function TeamPage() {
  const [team, setTeam] = useState<Member[]>([
    {
      id: 1,
      name: "Alice Johnson",
      role: "Project Manager",
      avatar: "https://i.pravatar.cc/150?img=11",
      online: true,
      tasksInProgress: 3,
      tasksDone: 5,
    },
    {
      id: 2,
      name: "Bob Williams",
      role: "Frontend Developer",
      avatar: "https://i.pravatar.cc/150?img=12",
      online: false,
      tasksInProgress: 2,
      tasksDone: 8,
    },
    {
      id: 3,
      name: "Charlie Smith",
      role: "UI/UX Designer",
      avatar: "https://i.pravatar.cc/150?img=13",
      online: true,
      tasksInProgress: 1,
      tasksDone: 6,
    },
    {
      id: 4,
      name: "David Lee",
      role: "Backend Engineer",
      avatar: "https://i.pravatar.cc/150?img=14",
      online: false,
      tasksInProgress: 4,
      tasksDone: 10,
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newMember, setNewMember] = useState({ name: "", role: "" });

  const filteredTeam = team.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddMember = () => {
    if (!newMember.name.trim() || !newMember.role.trim())
      return alert("Isi semua field!");
    const newId = team.length + 1;
    setTeam([
      ...team,
      {
        id: newId,
        name: newMember.name,
        role: newMember.role,
        avatar: `https://i.pravatar.cc/150?img=${10 + newId}`,
        online: false,
        tasksInProgress: 0,
        tasksDone: 0,
      },
    ]);
    setNewMember({ name: "", role: "" });
    setShowModal(false);
  };

  const toggleStatus = (id: number) => {
    setTeam((prev) =>
      prev.map((m) => (m.id === id ? { ...m, online: !m.online } : m))
    );
  };

  return (
    <div className="flex">
      <Sidebar active="Team" />
      <div className="flex-1 ml-64">
        <HeaderBar />
        <main className="pt-20 px-8 min-h-screen bg-gray-50">
          {/* HEADER */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-1">Team Members</h1>
              <p className="text-gray-600">
                Manage your team and track their progress
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search member..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 pr-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <Button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2"
              >
                <UserPlus className="w-4 h-4" /> Add Member
              </Button>
            </div>
          </div>

          {/* TEAM GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTeam.map((member) => (
              <Card key={member.id} className="p-4 hover:shadow-md transition">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <CardTitle className="text-lg">{member.name}</CardTitle>
                      <p className="text-sm text-gray-500">{member.role}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleStatus(member.id)}
                    className={`flex items-center text-xs px-2 py-1 rounded-full transition ${
                      member.online
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    <Circle
                      className={`w-3 h-3 mr-1 ${
                        member.online ? "fill-green-500" : "fill-gray-400"
                      }`}
                    />
                    {member.online ? "Online" : "Offline"}
                  </button>
                </CardHeader>

                <CardContent>
                  <div className="flex justify-between text-sm mt-4">
                    <div className="flex items-center gap-1 text-yellow-600">
                      <Clock className="w-4 h-4" />
                      <span>{member.tasksInProgress} In Progress</span>
                    </div>
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span>{member.tasksDone} Done</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* MODAL ADD MEMBER */}
          {showModal && (
            <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
              <div className="bg-white rounded-xl shadow-lg p-6 w-96">
                <h2 className="text-xl font-semibold mb-4">Add New Member</h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={newMember.name}
                    onChange={(e) =>
                      setNewMember({ ...newMember, name: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Role"
                    value={newMember.role}
                    onChange={(e) =>
                      setNewMember({ ...newMember, role: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex justify-end mt-6 gap-3">
                  <Button
                    variant="secondary"
                    onClick={() => setShowModal(false)}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800"
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleAddMember}>Add</Button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
