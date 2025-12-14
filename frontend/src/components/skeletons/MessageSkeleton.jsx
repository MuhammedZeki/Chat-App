const MessageSkeleton = () => {
  const skeletonMessages = Array(6).fill(null);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {skeletonMessages.map((_, idx) => (
        <div
          key={idx}
          className={`flex ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}
        >
          <div
            className={`flex gap-3 max-w-[70%] ${
              idx % 2 === 0 ? "flex-row" : "flex-row-reverse"
            }`}
          >
            {/* Avatar Skeleton */}
            <div className="flex-shrink-0">
              <div className="skeleton w-10 h-10 rounded-full" />
            </div>

            {/* Message Skeleton */}
            <div className="flex flex-col gap-2">
              <div className="skeleton h-3 w-16" />
              <div className="skeleton h-20 w-[200px] rounded-2xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessageSkeleton;
