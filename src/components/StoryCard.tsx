import { Avatar } from "@/components/ui/avatar";

interface StoryCardProps {
  username: string;
  image: string;
  isLive?: boolean;
}

export const StoryCard = ({ username, image, isLive }: StoryCardProps) => {
  return (
    <div className="relative flex-shrink-0 w-24 cursor-pointer">
      <div className="relative w-24 h-36 rounded-lg overflow-hidden">
        <img
          src={image}
          alt={username}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
        {isLive && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded">
            LIVE
          </span>
        )}
        <div className="absolute bottom-2 left-2 right-2">
          <p className="text-white text-sm truncate">{username}</p>
        </div>
      </div>
    </div>
  );
};