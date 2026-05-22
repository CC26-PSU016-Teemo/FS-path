import {
  Target,
  Menu,
  X,
  Bell,
} from "lucide-react";

import {
  NavLink,
} from "react-router-dom";

import {
  useState,
  useEffect
} from "react";

import {
  useAuth,
} from "../context/UseAuth";

import NotificationSection
  from "./notifications/NotificationSection";

function Navbar() {

  const {
    user,
    logout,
  } = useAuth();

  const [open, setOpen] =
    useState(false);

  const [
    showNotifications,
    setShowNotifications
  ] = useState(false);

  const [requests, setRequests] =
    useState([]);

  const menu = [
    { name: "Dashboard", path: "/dashboard", },
    { name: "Feed", path: "/feed", },
    { name: "Competitions", path: "/competitions", },
    { name: "Profile", path: "/profile", },
  ];

  useEffect(() => {

    const fetchRequests =
      async () => {

        try {

          const token =
            localStorage.getItem(
              "token"
            );

          const response =
            await fetch(
              "http://localhost:5000/api/team-request/my",
              {
                headers: {
                  Authorization:
                    `Bearer ${token}`,
                },
              }
            );

          const data =
            await response.json();

          setRequests(
            data.requests || []
          );

        } catch (error) {

          console.log(error);

        }

      };

    fetchRequests();

  }, []);

  return (

    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">

      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center">

        {/* LEFT */}
        <div className="flex items-center gap-2 flex-1">

          <Target className="text-pink-500 w-5 h-5" />

          <span className="font-bold text-blue-900 text-lg tracking-wide">

            TEEMO

          </span>

        </div>

        {/* CENTER */}
        <nav className="hidden md:flex justify-center flex-1 gap-8 text-sm font-medium text-gray-600">

          {menu.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-semibold"
                  : "hover:text-blue-500 transition"
              }
            >

              {item.name}

            </NavLink>

          ))}

        </nav>

        {/* RIGHT */}
        <div className="flex items-center justify-end gap-3 flex-1 relative">

          {/* MOBILE MENU */}
          <button
            onClick={() =>
              setOpen(!open)
            }
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >

            {open
              ? <X size={20} />
              : <Menu size={20} />}

          </button>

          {/* DESKTOP USER */}
          <div className="hidden md:flex items-center gap-4">

            {/* Notification */}
            <div className="relative">

              <button
                onClick={() =>
                  setShowNotifications(
                    !showNotifications
                  )
                }
                className="relative w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
              >

                <Bell size={18} />

                {/* Badge */}
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />

              </button>

              {/* Dropdown */}
              {showNotifications && (

                <NotificationSection
                  requests={requests}
                  onClose={() =>
                    setShowNotifications(false)}
                    />

              )}

            </div>

            {/* User Avatar */}
            <img
              src={
                user?.profilePicture ||
                `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.username}`
              }
              alt="avatar"
              className="w-9 h-9 rounded-full object-cover border"
            />

            {/* Username */}
            <span className="text-sm font-medium text-gray-700 truncate max-w-[120px]">

              {user?.fullName}

            </span>

            {/* Logout */}
            <button
              onClick={logout}
              className="px-4 py-1.5 text-sm border border-red-300 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition"
            >

              Logout

            </button>

          </div>

        </div>

      </div>

      {/* MOBILE DROPDOWN */}
      {open && (

        <div className="md:hidden border-t border-gray-200 px-4 py-3 space-y-3 bg-white">

          {menu.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              onClick={() =>
                setOpen(false)
              }
              className="block text-sm text-gray-700 hover:text-blue-500"
            >

              {item.name}

            </NavLink>

          ))}

          <div className="pt-3 border-t border-gray-100 flex items-center justify-between">

            <span className="text-sm text-gray-600">

              {user?.fullName}

            </span>

            <button
              onClick={logout}
              className="text-sm text-red-500"
            >

              Logout

            </button>

          </div>

        </div>

      )}

    </header>

  );

}

export default Navbar;