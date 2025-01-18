import { MessageSquare, Heart, Bookmark } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";

interface PostProps {
  username: string;
  timeAgo: string;
  content: string;
  likes: number;
  image?: string;
  userAvatar?: string;
}

export const Post = ({
  username,
  timeAgo,
  content,
  likes,
  image,
  userAvatar,
}: PostProps) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
      <div className="flex items-center mb-4">
        <Avatar className="h-10 w-10">
          <img
            src={userAvatar || "/placeholder.svg"}
            alt={username}
            className="rounded-full"
          />
        </Avatar>
        <div className="ml-3">
          <h3 className="font-semibold text-gray-900">{username}</h3>
          <p className="text-sm text-gray-500">{timeAgo}</p>
        </div>
      </div>
      
      <p className="text-gray-800 mb-4">{content}</p>
      
      {image && (
        <div className="mb-4">
          <img
            src={image}
            alt="Post content"
            className="rounded-lg w-full object-cover"
          />
        </div>
      )}
      
      <div className="flex items-center justify-between text-gray-500">
        <button className="flex items-center gap-1">
          <Heart className="w-5 h-5" />
          <span className="text-sm">{likes}</span>
        </button>
        <button className="flex items-center gap-1">
          <MessageSquare className="w-5 h-5" />
          <span className="text-sm">Comment</span>
        </button>
        <button>
          <Bookmark className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};