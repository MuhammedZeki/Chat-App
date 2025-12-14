import { useChatStore } from "../store/useChatStore";
import SideBar from "../components/SideBar";
import NoChatPage from "../components/NoChatPage";
import ChatPage from "../components/ChatPage";

const HomePage = () => {
  const { selectedUser } = useChatStore();
  return (
    <div className="min-h-screen bg-base-200 pt-20 pb-6 px-4">
      <div className="container mx-auto max-w-7xl h-[calc(100vh-8rem)]">
        <div className="backdrop-blur-xl bg-base-100/70 border border-base-content/10 rounded-3xl shadow-2xl h-full overflow-hidden">
          <div className="flex h-full">
            <SideBar />
            {selectedUser ? <ChatPage /> : <NoChatPage />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
