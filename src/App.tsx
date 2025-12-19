import { useState, useEffect } from "react";
import { RequestBuilder } from "./components/RequestBuilder";
import { ResponseDisplay } from "./components/ResponseDisplay";
import { SavedRequestsPanel } from "./components/SavedRequestsPanel";
import { SavedRequest } from "./types";
import { storage } from "./utils/storage";
import { Menu, Zap, Terminal, Sparkles, Command } from "lucide-react";

export default function App() {
  const [savedRequests, setSavedRequests] = useState<SavedRequest[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeCommand, setActiveCommand] = useState("");

  useEffect(() => {
    const loaded = storage.getSavedRequests();
    setSavedRequests(loaded);
  }, []);

  useEffect(() => {
    storage.saveSavedRequests(savedRequests);
  }, [savedRequests]);

  useEffect(() => {
    const handleLoadRequest = (event: CustomEvent) => {
      const request = event.detail as SavedRequest;
      window.dispatchEvent(
        new CustomEvent("load-request-data", { detail: request })
      );
    };

    window.addEventListener("load-request", handleLoadRequest as EventListener);
    return () => {
      window.removeEventListener(
        "load-request",
        handleLoadRequest as EventListener
      );
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey) {
        switch (e.key) {
          case "k":
            e.preventDefault();
            setActiveCommand("search");
            break;
          case "s":
            e.preventDefault();
            window.dispatchEvent(new CustomEvent("save-request"));
            break;
          case "Enter":
            e.preventDefault();
            window.dispatchEvent(new CustomEvent("send-request"));
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex">
      {/* Dynamic background grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Command palette overlay */}
      {activeCommand === "search" && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center pt-20">
          <div className="w-full max-w-2xl mx-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden">
              <div className="flex items-center gap-3 p-4 border-b border-gray-800">
                <Command className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setActiveCommand("");
                  }}
                />
              </div>
              <div className="p-2">
                <div className="text-xs text-gray-500 px-2 py-1">
                  SUGGESTED COMMANDS
                </div>
                <div className="space-y-1">
                  <div className="px-2 py-2 hover:bg-gray-800 rounded cursor-pointer flex items-center gap-3">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm">Send Request</span>
                    <kbd className="ml-auto text-xs bg-gray-800 px-2 py-1 rounded">
                      ⌘Enter
                    </kbd>
                  </div>
                  <div className="px-2 py-2 hover:bg-gray-800 rounded cursor-pointer flex items-center gap-3">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    <span className="text-sm">Save Request</span>
                    <kbd className="ml-auto text-xs bg-gray-800 px-2 py-1 rounded">
                      ⌘S
                    </kbd>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div
        className={`relative z-10 transition-all duration-700 ease-in-out ${
          isSidebarOpen ? "w-80" : "w-0"
        }`}
      >
        <div className="h-full bg-gray-900/50 backdrop-blur-xl border-r border-gray-800 overflow-hidden">
          <SavedRequestsPanel
            savedRequests={savedRequests}
            setSavedRequests={setSavedRequests}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Header */}
        <header className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-transparent" />
          <div className="relative border-b border-gray-800 px-6 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="group relative p-3 bg-gray-800/50 hover:bg-gray-800 rounded-xl transition-all duration-300"
                >
                  <Menu className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity" />
                </button>
                <div className="flex items-center gap-4">
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                    <div className="relative p-3 bg-black rounded-xl">
                      <Terminal className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                      <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                        ApiTest
                      </span>
                    </h1>
                    <p className="text-xs text-gray-500 mt-1">
                      Professional API Testing Suite
                    </p>
                  </div>
                  <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800/50 rounded-full border border-gray-700">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm text-gray-400">Connected</span>
                </div>
                <button
                  onClick={() => setActiveCommand("search")}
                  className="px-3 py-1.5 bg-gray-800/50 hover:bg-gray-800 rounded-lg text-sm text-gray-400 hover:text-white transition-all duration-300 border border-gray-700"
                >
                  <kbd className="text-xs">⌘K</kbd> Commands
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Request Builder and Response */}
        <main className="flex-1 p-6 space-y-6 overflow-auto">
          <RequestBuilder
            savedRequests={savedRequests}
            setSavedRequests={setSavedRequests}
          />
          <ResponseDisplay />
        </main>
      </div>
    </div>
  );
}
