import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Camera, Mail, User, Calendar, Shield } from "lucide-react";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="min-h-screen pt-20 pb-10 bg-base-200">
      <div className="max-w-2xl mx-auto p-4">
        <div className="backdrop-blur-xl bg-base-100/70 border border-base-content/10 rounded-3xl shadow-2xl p-8 mb-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-xl mb-4">
              <User className="w-8 h-8 text-primary-content" />
            </div>
            <h1 className="text-3xl font-bold text-base-content mb-2">
              Profile
            </h1>
            <p className="text-base-content/60">
              Manage your profile information
            </p>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-base-100/70 border border-base-content/10 rounded-3xl shadow-2xl p-8 mb-6">
          <div className="flex flex-col items-center gap-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative">
                <img
                  src={selectedImg || authUser.profilePic || "/avatar.png"}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-base-100"
                />
                <label
                  htmlFor="avatar-upload"
                  className={`
                    absolute bottom-0 right-0 
                    bg-gradient-to-br from-primary to-secondary
                    hover:scale-110
                    p-3 rounded-full cursor-pointer 
                    transition-all duration-300 shadow-lg
                    ${
                      isUpdatingProfile
                        ? "animate-pulse pointer-events-none"
                        : ""
                    }
                  `}
                >
                  <Camera className="w-5 h-5 text-primary-content" />
                  <input
                    type="file"
                    id="avatar-upload"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isUpdatingProfile}
                  />
                </label>
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm text-base-content/60">
                {isUpdatingProfile
                  ? "Uploading..."
                  : "Click the camera icon to update your photo"}
              </p>
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-base-100/70 border border-base-content/10 rounded-3xl shadow-2xl p-8 mb-6 space-y-6">
          <h2 className="text-xl font-bold text-base-content mb-6">
            Personal Information
          </h2>

          <div className="group">
            <label className="flex items-center gap-2 text-sm font-semibold text-base-content/70 mb-2">
              <User className="w-4 h-4" />
              Full Name
            </label>
            <div className="backdrop-blur-sm bg-base-200/50 border border-base-content/10 rounded-xl px-4 py-3 transition-all duration-300 group-hover:border-primary/30">
              <p className="text-base-content">{authUser?.fullName}</p>
            </div>
          </div>

          <div className="group">
            <label className="flex items-center gap-2 text-sm font-semibold text-base-content/70 mb-2">
              <Mail className="w-4 h-4" />
              Email Address
            </label>
            <div className="backdrop-blur-sm bg-base-200/50 border border-base-content/10 rounded-xl px-4 py-3 transition-all duration-300 group-hover:border-primary/30">
              <p className="text-base-content">{authUser?.email}</p>
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-base-100/70 border border-base-content/10 rounded-3xl shadow-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-content" />
            </div>
            <h2 className="text-xl font-bold text-base-content">
              Account Information
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 backdrop-blur-sm bg-base-200/50 border border-base-content/10 rounded-xl hover:border-primary/30 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-primary" />
                </div>
                <span className="font-medium text-base-content">
                  Member Since
                </span>
              </div>
              <span className="text-base-content/70 font-medium">
                {authUser.createdAt?.split("T")[0]}
              </span>
            </div>

            <div className="flex items-center justify-between p-4 backdrop-blur-sm bg-base-200/50 border border-base-content/10 rounded-xl hover:border-primary/30 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-success" />
                </div>
                <span className="font-medium text-base-content">
                  Account Status
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                <span className="text-success font-semibold">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
