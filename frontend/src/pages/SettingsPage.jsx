import React from "react";
import { Send, Palette, Eye } from "lucide-react";
import { useThemeStore } from "../store/useThemeStore";
import { Themes } from "../lib/themes";

const Messages = [
  { id: 1, content: "Hey! How's it going?", isSent: false },
  {
    id: 2,
    content: "I'm doing great! Just working on some new features.",
    isSent: true,
  },
];

const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="min-h-screen pt-20 pb-10 bg-base-200">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="backdrop-blur-xl bg-base-100/70 border border-base-content/10 rounded-3xl shadow-2xl p-8 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-xl">
              <Palette className="w-8 h-8 text-primary-content" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-base-content">Settings</h1>
              <p className="text-base-content/60 mt-1">
                Customize your chat experience
              </p>
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-base-100/70 border border-base-content/10 rounded-3xl shadow-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Palette className="w-5 h-5 text-primary-content" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-base-content">Theme</h2>
              <p className="text-sm text-base-content/60">
                Choose a theme for your chat interface
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
            {Themes.map((t) => (
              <button
                key={t}
                className={`
                  group flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300
                  ${
                    theme === t
                      ? "bg-primary/10 border-2 border-primary shadow-lg scale-105"
                      : "bg-base-200/50 border-2 border-transparent hover:border-primary/30 hover:scale-105"
                  }
                `}
                onClick={() => setTheme(t)}
              >
                <div
                  className="relative h-10 w-full rounded-lg overflow-hidden shadow-md"
                  data-theme={t}
                >
                  <div className="absolute inset-0 grid grid-cols-4 gap-0.5 p-1">
                    <div className="rounded bg-primary"></div>
                    <div className="rounded bg-secondary"></div>
                    <div className="rounded bg-accent"></div>
                    <div className="rounded bg-neutral"></div>
                  </div>
                </div>
                <span
                  className={`
                  text-xs font-semibold truncate w-full text-center
                  ${theme === t ? "text-primary" : "text-base-content/70"}
                `}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="backdrop-blur-xl bg-base-100/70 border border-base-content/10 rounded-3xl shadow-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
              <Eye className="w-5 h-5 text-secondary-content" />
            </div>
            <h3 className="text-xl font-bold text-base-content">Preview</h3>
          </div>

          <div className="backdrop-blur-sm bg-base-200/50 rounded-2xl p-6 border border-base-content/10">
            <div className="max-w-lg mx-auto">
              <div className="backdrop-blur-xl bg-base-100/80 rounded-2xl shadow-xl overflow-hidden border border-base-content/10">
                <div className="px-5 py-4 border-b border-base-content/10 bg-base-100/50">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-content font-bold shadow-lg">
                        J
                      </div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-base-100"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-base-content">
                        John Doe
                      </h3>
                      <p className="text-xs text-success flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-success rounded-full animate-pulse"></span>
                        Online
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 space-y-4 min-h-[200px] max-h-[200px] overflow-y-auto bg-base-100/30">
                  {Messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.isSent ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`
                          max-w-[80%] rounded-2xl p-4 shadow-lg backdrop-blur-sm
                          ${
                            message.isSent
                              ? "bg-primary text-primary-content"
                              : "bg-base-200/80"
                          }
                        `}
                      >
                        <p className="text-sm leading-relaxed">
                          {message.content}
                        </p>
                        <p
                          className={`
                            text-[10px] mt-2 font-medium
                            ${
                              message.isSent
                                ? "text-primary-content/60"
                                : "text-base-content/50"
                            }
                          `}
                        >
                          12:00 PM
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-5 border-t border-base-content/10 bg-base-100/50">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      className="input input-bordered flex-1 text-sm backdrop-blur-sm bg-base-200/50 border-base-content/10 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                      placeholder="Type a message..."
                      value="This is a preview"
                      readOnly
                    />
                    <button className="btn btn-primary min-h-0 h-11 px-5 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
