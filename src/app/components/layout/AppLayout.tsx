import * as React from "react"
import { useLocation, useNavigate } from "react-router"
import { NavLink } from "../ui/RouterLink"
import { 
  LayoutDashboard, 
  Wallet, 
  CreditCard, 
  Target, 
  Landmark, 
  TrendingUp, 
  Activity, 
  Bell, 
  Settings, 
  LogOut,
  Menu,
  X,
  User as UserIcon,
  Home,
  Tag,
  FileText
} from "lucide-react"
import { useApp } from "../../context/AppContext"
import { Button } from "../ui/Button"
import { cn } from "../../lib/utils"

interface NavItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
  isCollapsed?: boolean;
}

const NavItem = ({ to, icon: Icon, label, isCollapsed }: NavItemProps) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
          isActive 
            ? "bg-indigo-50 text-indigo-700 font-medium" 
            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
        )
      }
    >
      <Icon className="h-5 w-5 shrink-0" />
      {!isCollapsed && <span>{label}</span>}
      {isCollapsed && (
        <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
          {label}
        </div>
      )}
    </NavLink>
  )
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout, household } = useApp()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const location = useLocation()

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  const navItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/accounts", icon: Wallet, label: "Accounts" },
    { to: "/transactions", icon: CreditCard, label: "Transactions" },
    { to: "/categories", icon: Tag, label: "Categories" },
    { to: "/goals", icon: Target, label: "Goals" },
    { to: "/loans", icon: Landmark, label: "Loans" },
    { to: "/insights", icon: TrendingUp, label: "Insights" },
    { to: "/simulation", icon: Activity, label: "Simulation" },
    { to: "/reports", icon: FileText, label: "Reports" },
  ]

  const secondaryNavItems = [
    { to: "/households", icon: Home, label: "Households" },
    { to: "/notifications", icon: Bell, label: "Notifications" },
    { to: "/settings", icon: Settings, label: "Settings" },
  ]

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">H</div>
          <span className="font-semibold text-slate-900">{household?.name || "Household"}</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </header>

      {/* Sidebar - Desktop & Mobile Drawer */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:h-screen sticky top-0 flex flex-col",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo Area */}
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-indigo-200 shadow-md">
            H
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 leading-none">Household</span>
            <span className="text-xs text-slate-500 font-medium mt-1">Financial Platform</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1">
          <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Overview</div>
          {navItems.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}

          <div className="px-3 mb-2 mt-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">System</div>
          {secondaryNavItems.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-100">
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 p-2 rounded-lg transition-colors",
                isActive ? "bg-indigo-50" : "hover:bg-slate-50"
              )
            }
          >
            <div className="flex items-center gap-3 flex-1">
               {currentUser?.avatarUrl ? (
                  <img src={currentUser.avatarUrl} alt={currentUser.name} className="h-9 w-9 rounded-full object-cover border border-slate-200" />
               ) : (
                  <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                    <UserIcon className="h-5 w-5" />
                  </div>
               )}
               <div className="flex-1 min-w-0">
                 <p className="text-sm font-medium text-slate-900 truncate">{currentUser?.name || "Guest"}</p>
                 <p className="text-xs text-slate-500 truncate">{currentUser?.role || "Viewer"}</p>
               </div>
            </div>
          </NavLink>
          <Button 
            variant="ghost" 
            size="sm" 
            className="w-full mt-2 text-slate-600 hover:text-red-600 justify-start gap-2" 
            onClick={logout}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-[calc(100vh-64px)] md:h-screen">
        <div className="max-w-7xl mx-auto p-4 md:p-8 lg:p-10 space-y-8">
           {children}
        </div>
      </main>
    </div>
  )
}
