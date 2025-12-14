import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { Users } from "lucide-react";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { useAuthStore } from "../store/useAuthStore";

const SideBar = () => {
  const { getUsers, selectedUser, users, isUsersLoading, setSelectedUser } =
    useChatStore();
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const { onlineUsers } = useAuthStore();

  const filteredUsers = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users;

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className="h-full w-20 lg:w-80 border-r border-base-content/10 flex flex-col transition-all duration-300 bg-base-200/30">
      <div className="p-5 border-b border-base-content/10 bg-base-100/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
            <Users className="w-5 h-5 text-primary-content" />
          </div>
          <span className="font-bold text-lg text-base-content hidden lg:block">
            Contacts
          </span>
        </div>

        <div className="hidden lg:block space-y-3">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="checkbox checkbox-sm checkbox-primary"
            />
            <span className="text-sm font-medium text-base-content group-hover:text-primary transition-colors">
              Show online only
            </span>
          </label>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-base-content/60 font-medium">
              {onlineUsers.length - 1} online
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-3 px-2">
        {filteredUsers.map((user) => (
          <button
            key={user._id}
            onClick={() => setSelectedUser(user)}
            className={`
              w-full p-3 mb-2 flex items-center gap-3 rounded-xl
              transition-all duration-300
              ${
                selectedUser?._id === user._id
                  ? "bg-primary/10 border-2 border-primary shadow-lg scale-[1.02]"
                  : "bg-base-100/50 border-2 border-transparent hover:border-primary/30 hover:bg-base-100/80 hover:scale-[1.02]"
              }
            `}
          >
            <div className="relative mx-auto lg:mx-0 flex-shrink-0">
              <div className="relative">
                <img
                  src={user.profilePic || "/avatar.png"}
                  alt={user.name}
                  className="w-12 h-12 object-cover rounded-full border-2 border-base-content/10"
                />
                {onlineUsers.includes(user._id) && (
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-success rounded-full ring-2 ring-base-100 animate-pulse" />
                )}
              </div>
            </div>

            <div className="hidden lg:block text-left min-w-0 flex-1">
              <div
                className={`
                font-semibold truncate text-sm
                ${
                  selectedUser?._id === user._id
                    ? "text-primary"
                    : "text-base-content"
                }
              `}
              >
                {user.fullName}
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div
                  className={`
                  w-1.5 h-1.5 rounded-full
                  ${
                    onlineUsers.includes(user._id)
                      ? "bg-success"
                      : "bg-base-content/30"
                  }
                `}
                ></div>
                <span
                  className={`
                  text-xs font-medium
                  ${
                    onlineUsers.includes(user._id)
                      ? "text-success"
                      : "text-base-content/50"
                  }
                `}
                >
                  {onlineUsers.includes(user._id) ? "Online" : "Offline"}
                </span>
              </div>
            </div>
          </button>
        ))}

        {filteredUsers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <div className="w-16 h-16 rounded-full bg-base-300/50 flex items-center justify-center mb-4">
              <Users className="w-8 h-8 text-base-content/30" />
            </div>
            <p className="text-center text-base-content/50 text-sm font-medium">
              No online users
            </p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default SideBar;
