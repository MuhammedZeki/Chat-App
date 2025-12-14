import { useEffect, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import ChatHeader from "./ChatHeader";
import MessageSkeleton from "./skeletons/MessageSkeleton";
import MessageInput from "./MessageInput";
import { useAuthStore } from "../store/useAuthStore";

const ChatPage = () => {
  const {
    selectedUser,
    getMessages,
    isMessagesLoading,
    messages,
    subscribeToNewMessages,
    unsubscribeFromNewMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessages(selectedUser?._id);
    subscribeToNewMessages();
    return () => {
      unsubscribeFromNewMessages();
    };
  }, [
    getMessages,
    selectedUser?._id,
    subscribeToNewMessages,
    unsubscribeFromNewMessages,
  ]);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [messages]);

  if (isMessagesLoading)
    return (
      <div className="flex-1 flex flex-col overflow-auto bg-base-200/30">
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </div>
    );

  return (
    <div className="flex-1 flex flex-col overflow-auto bg-base-200/30">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message._id}
            className={`flex ${
              message.senderId === authUser._id
                ? "justify-end"
                : "justify-start"
            }`}
            ref={messageEndRef}
          >
            <div
              className={`flex gap-3 max-w-[70%] ${
                message.senderId === authUser._id
                  ? "flex-row-reverse"
                  : "flex-row"
              }`}
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full border-2 border-base-content/10 overflow-hidden">
                  <img
                    src={
                      message.senderId === authUser._id
                        ? authUser.profilePic || "/avatar.png"
                        : selectedUser.profilePic || "/avatar.png"
                    }
                    alt="profile pic"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <div
                  className={`text-xs text-base-content/50 mb-1 ${
                    message.senderId === authUser._id
                      ? "text-right"
                      : "text-left"
                  }`}
                >
                  {new Date(message.createdAt).toLocaleDateString("tr-TR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>

                <div
                  className={`
                  backdrop-blur-xl rounded-2xl px-4 py-3 shadow-lg
                  ${
                    message.senderId === authUser._id
                      ? "bg-primary text-primary-content"
                      : "bg-base-100/70 border border-base-content/10"
                  }
                `}
                >
                  {message.image && (
                    <img
                      src={message.image}
                      alt="Attachment"
                      className="max-w-[200px] rounded-xl mb-2"
                    />
                  )}
                  {message.text && (
                    <p className="text-sm leading-relaxed">{message.text}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <MessageInput />
    </div>
  );
};

export default ChatPage;
