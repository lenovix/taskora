import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="flex">
      <Sidebar active="Settings" />
      <div className="flex-1 ml-64">
        <HeaderBar />
        <main className="pt-20 px-8 min-h-screen bg-gray-50">
          <h1 className="text-3xl font-bold mb-6">Settings</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Theme Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Theme Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block font-medium text-gray-700 mb-2">
                    Choose Theme
                  </label>
                  <select
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="w-full border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="system">System Default</option>
                  </select>
                </div>
                <Button
                  onClick={() => alert(`Theme updated to: ${theme}`)}
                  className="mt-2"
                >
                  Save Theme
                </Button>
              </CardContent>
            </Card>

            {/* Language Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Language Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block font-medium text-gray-700 mb-2">
                    Choose Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="en">English</option>
                    <option value="id">Bahasa Indonesia</option>
                    <option value="jp">日本語</option>
                  </select>
                </div>
                <Button
                  onClick={() => alert(`Language changed to: ${language}`)}
                  className="mt-2"
                >
                  Save Language
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Notifications */}
          <Card className="mt-8 lg:w-1/2">
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-800">
                  Enable Notifications
                </p>
                <p className="text-sm text-gray-500">
                  Get alerts for tasks, updates, and project changes
                </p>
              </div>
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={() => setNotifications(!notifications)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-500 relative transition-all">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-5 transition-transform"></div>
                </div>
              </label>
            </CardContent>
          </Card>

          {/* Save All */}
          <div className="mt-10">
            <Button
              onClick={() =>
                alert(
                  `Saved all settings:\nTheme: ${theme}\nLanguage: ${language}\nNotifications: ${notifications}`
                )
              }
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Save All Settings
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
