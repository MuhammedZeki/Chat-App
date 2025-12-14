import { X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  return (
    <div className="backdrop-blur-xl bg-base-100/50 border-b border-base-content/10 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border-2 border-base-content/10 overflow-hidden">
              <img
                src={selectedUser.profilePic || "/avatar.png"}
                alt={selectedUser.fullName}
                className="w-full h-full object-cover"
              />
            </div>
            {onlineUsers.includes(selectedUser._id) && (
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-success rounded-full ring-2 ring-base-100 animate-pulse" />
            )}
          </div>

          <div>
            <h3 className="font-bold text-base-content text-lg">
              {selectedUser.fullName}
            </h3>
            <div className="flex items-center gap-1.5">
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  onlineUsers.includes(selectedUser._id)
                    ? "bg-success"
                    : "bg-base-content/30"
                }`}
              ></div>
              <p
                className={`text-sm font-medium ${
                  onlineUsers.includes(selectedUser._id)
                    ? "text-success"
                    : "text-base-content/50"
                }`}
              >
                {onlineUsers.includes(selectedUser._id) ? "Online" : "Offline"}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setSelectedUser(null)}
          className="w-10 h-10 rounded-xl bg-base-200/50 hover:bg-error/10 hover:text-error flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;
