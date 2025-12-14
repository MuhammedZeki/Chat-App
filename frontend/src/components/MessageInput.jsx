import { useState, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import toast from "react-hot-toast";
import { Image, Send, X } from "lucide-react";

const MessageInput = () => {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const { sendMessage } = useChatStore();
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() && !image) return;

    try {
      await sendMessage({
        text: text.trim(),
        image: image,
      });

      setText("");
      setImage(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="backdrop-blur-xl bg-base-100/50 border-t border-base-content/10 p-4">
      {image && (
        <div className="mb-3">
          <div className="relative inline-block">
            <img
              src={image}
              alt="Preview"
              className="w-24 h-24 object-cover rounded-xl border-2 border-base-content/10"
            />
            <button
              onClick={removeImage}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-error text-error-content flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
              type="button"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex items-center gap-3">
        <div className="flex-1 flex gap-2">
          <input
            type="text"
            className="flex-1 input input-bordered backdrop-blur-sm bg-base-200/50 border-base-content/10 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
            placeholder="Type a message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageChange}
          />

          <button
            type="button"
            className={`hidden sm:flex btn btn-circle backdrop-blur-sm transition-all duration-300 ${
              image
                ? "bg-success/20 text-success border-success/30 hover:bg-success/30"
                : "bg-base-200/50 border-base-content/10 hover:bg-base-200"
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            <Image size={20} />
          </button>
        </div>

        <button
          type="submit"
          className="btn btn-circle btn-primary shadow-lg hover:shadow-xl transform hover:scale-110 transition-all disabled:opacity-50 disabled:scale-100"
          disabled={!text.trim() && !image}
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
