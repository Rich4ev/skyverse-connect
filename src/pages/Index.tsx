import { Post } from "@/components/Post";
import { StoryCard } from "@/components/StoryCard";
import { BottomNav } from "@/components/BottomNav";
import { ScrollArea } from "@/components/ui/scroll-area";

const Index = () => {
  const stories = [
    { username: "Richard Tea", image: "/lovable-uploads/858179dd-be10-40b0-9933-0f49d697fab6.png", isLive: true },
    { username: "Quiche Hollandaise", image: "/placeholder.svg" },
    { username: "Max Conversion", image: "/placeholder.svg" },
    { username: "Fletcher Spinnet", image: "/placeholder.svg" },
    { username: "Dorothy Lynch", image: "/placeholder.svg" },
  ];

  const posts = [
    {
      username: "Quiche Hollandaise",
      timeAgo: "32 minutes ago",
      content: "Mauris ultrices ut mauris ut elementum nunc. Quisque eu vulputate nunc. Sed odio lectus, malesuada ac eut hendrerit id, aliquet ac eut purus.",
      likes: 27,
      userAvatar: "/placeholder.svg"
    },
    {
      username: "Jarvis Pepperspray",
      timeAgo: "45 minutes ago",
      content: "Integer interdum ornare lorem. Cras molestie augue quis ex interdum, non suscipit arcu.",
      likes: 15,
      image: "/placeholder.svg",
      userAvatar: "/placeholder.svg"
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <header className="bg-sky-primary text-white p-4 sticky top-0 z-10">
        <h1 className="text-xl font-semibold">Home</h1>
      </header>

      {/* Stories */}
      <ScrollArea className="w-full whitespace-nowrap p-4">
        <div className="flex gap-4">
          {stories.map((story, index) => (
            <StoryCard key={index} {...story} />
          ))}
        </div>
      </ScrollArea>

      {/* Posts Feed */}
      <div className="px-4">
        {posts.map((post, index) => (
          <Post key={index} {...post} />
        ))}
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
};

export default Index;