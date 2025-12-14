import { MessageSquare, Sparkles } from "lucide-react";

const NoChatPage = () => {
  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center p-8 lg:p-16 bg-base-200/30 relative overflow-hidden">
      <div className="absolute top-20 left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-float-delayed"></div>

      <div className="relative z-10 max-w-md text-center space-y-8">
        <div className="flex justify-center items-center gap-4 mb-6">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>

            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-2xl animate-bounce">
              <MessageSquare className="w-10 h-10 text-primary-content" />
            </div>

            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center animate-pulse shadow-lg">
              <Sparkles className="w-4 h-4 text-accent-content" />
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-base-100/50 border border-base-content/10 rounded-3xl p-8 shadow-2xl space-y-4">
          <h2 className="text-3xl font-bold text-base-content bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Welcome to Chatty!
          </h2>
          <p className="text-base-content/70 text-lg leading-relaxed">
            Select a conversation from the sidebar to start chatting with your
            friends
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <div className="backdrop-blur-sm bg-base-100/30 border border-base-content/10 rounded-full px-4 py-2 text-sm font-medium text-base-content/70">
            💬 Real-time messaging
          </div>
          <div className="backdrop-blur-sm bg-base-100/30 border border-base-content/10 rounded-full px-4 py-2 text-sm font-medium text-base-content/70">
            📸 Share images
          </div>
          <div className="backdrop-blur-sm bg-base-100/30 border border-base-content/10 rounded-full px-4 py-2 text-sm font-medium text-base-content/70">
            🎨 Custom themes
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(20px) scale(0.95); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default NoChatPage;
