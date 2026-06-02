import {
  Target,
  Menu,
  X,
  Bell,
  LogOut,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

import {
  useAuth,
} from "../context/UseAuth";

import NotificationSection
  from "./notifications/NotificationSection";

function Navbar() {

  const navigate =
    useNavigate();

  const {
    user,
    setUser,
  } = useAuth();

  const [open, setOpen] =
    useState(false);

  const [
    showNotifications,
    setShowNotifications,
  ] = useState(false);

  const [requests, setRequests] =
    useState([]);

  const menu = [
    {
      name: "Dashboard",
      path: "/dashboard",
    },
    {
      name: "Feed",
      path: "/feed",
    },
    {
      name: "Competitions",
      path: "/competitions",
    },
    {
      name: "Profile",
      path: "/profile",
    },
  ];

  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    setUser(null);

    navigate("/login");

  };

  useEffect(() => {

    const fetchRequests =
      async () => {

        try {

          const token =
            localStorage.getItem(
              "token"
            );

          if (!token) return;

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

    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* LOGO */}
        <NavLink
          to="/"
          className="flex items-center gap-2"
        >

          <Target
            className="text-pink-500"
            size={22}
          />

          <span className="font-bold text-lg tracking-wide text-blue-900">

            TEEMO

          </span>

        </NavLink>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">

          {menu.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>

                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-600 hover:text-blue-500 transition"

              }
            >

              {item.name}

            </NavLink>

          ))}

        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* NOTIFICATION */}
          <div className="relative hidden md:block">

            <button
              onClick={() =>
                setShowNotifications(
                  !showNotifications
                )
              }
              className="relative w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center"
            >

              <Bell size={18} />

              {requests.length > 0 && (

                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />

              )}

            </button>

            {showNotifications && (

              <NotificationSection
                requests={requests}
                onClose={() =>
                  setShowNotifications(false)
                }
              />

            )}

          </div>

          {/* USER */}
          {user && (

            <div className="hidden md:flex items-center gap-3">

              <img
                src={
                  user.profilePicture ||
                  `https://api.dicebear.com/7.x/adventurer/svg?seed=${user.username}`
                }
                alt="avatar"
                className="w-10 h-10 rounded-full object-cover border"
              />

              <div className="flex flex-col max-w-[140px]">

                <span className="text-sm font-semibold text-gray-800 truncate">

                  {user.fullName}

                </span>

                <span className="text-xs text-gray-500 truncate">

                  @{user.username}

                </span>

              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-300 text-red-500 hover:bg-red-500 hover:text-white transition text-sm"
              >

                <LogOut size={16} />

                Logout

              </button>

            </div>

          )}

          {/* MOBILE BUTTON */}
          {/* MOBILE NOTIFICATION */}
          <div className="relative md:hidden">

            <button
              onClick={() =>
                setShowNotifications(
                  !showNotifications
                )
              }
              className="relative w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center"
            >

              <Bell size={18} />

              {requests.length > 0 && (

                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />

              )}

            </button>

            {showNotifications && (

              <div className="absolute right-0 mt-2 z-50">

                <NotificationSection
                  requests={requests}
                  onClose={() =>
                    setShowNotifications(false)
                  }
                />

              </div>

            )}

          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() =>
              setOpen(!open)
            }
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          >

            {open
              ? <X size={22} />
              : <Menu size={22} />}

          </button>

        </div>

      </div>

      {/* MOBILE MENU */}
      {open && (

        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-4">

          {/* MOBILE USER */}
          {user && (

            <div className="flex items-center gap-3 pb-4 border-b border-gray-100">

              <img
                src={
                  user.profilePicture ||
                  `https://api.dicebear.com/7.x/adventurer/svg?seed=${user.username}`
                }
                alt="avatar"
                className="w-12 h-12 rounded-full object-cover border"
              />

              <div className="min-w-0">

                <p className="font-semibold text-gray-800 truncate">

                  {user.fullName}

                </p>

                <p className="text-sm text-gray-500 truncate">

                  @{user.username}

                </p>

              </div>

            </div>

          )}

          {/* MOBILE NAV */}
          <nav className="flex flex-col gap-1">

            {menu.map((item) => (

              <NavLink
                key={item.name}
                to={item.path}
                onClick={() =>
                  setOpen(false)
                }
                className={({ isActive }) =>

                  `px-3 py-2 rounded-lg text-sm transition ${isActive
                    ? "bg-blue-50 text-blue-600 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                  }`

                }
              >

                {item.name}

              </NavLink>

            ))}

          </nav>

          {/* MOBILE ACTION */}
          <div className="pt-3 border-t border-gray-100">

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
            >

              <LogOut size={18} />

              Logout

            </button>

          </div>

        </div>

      )}

    </header>

  );

}

export default Navbar;