import { Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  FileText,
  Users,
  DollarSign,
  FolderKanban,
  Workflow as WorkflowIcon,
  Shield,
  TrendingUp,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { mcaProfile } from "../../data/mockData";

const navigationItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/legislative", label: "Legislative", icon: FileText },
  { path: "/ward-operations", label: "Ward Operations", icon: Users },
  { path: "/budget", label: "Budget Oversight", icon: DollarSign },
  { path: "/projects", label: "Projects", icon: FolderKanban },
  { path: "/workflow", label: "Workflow", icon: WorkflowIcon },
  { path: "/compliance", label: "Compliance", icon: Shield },
  { path: "/analytics", label: "Analytics", icon: TrendingUp },
];

export default function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const NavContent = () => (
    <>
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center text-white font-semibold text-lg">
            {mcaProfile.name.split(" ")[1][0]}
            {mcaProfile.name.split(" ")[2][0]}
          </div>
          <div>
            <div className="font-semibold text-white text-sm">
              {mcaProfile.name}
            </div>
            <div className="text-xs text-gray-400">{mcaProfile.ward}</div>
          </div>
        </div>
        <div className="text-xs text-gray-400">
          <div>{mcaProfile.county}</div>
          <div className="mt-1">
            {mcaProfile.party} • {mcaProfile.term}
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-green-600 text-white"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <div className="text-xs text-gray-400 text-center">
          IGPMP v1.0 • MCA Module
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-gray-800 text-white"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile sidebar */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-64 h-full bg-gray-800 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <NavContent />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:flex w-64 h-full bg-gray-800 flex-col fixed left-0 top-0">
        <NavContent />
      </div>
    </>
  );
}
