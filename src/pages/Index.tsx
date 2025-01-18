import { StoryCard } from "@/components/StoryCard";
import { Post } from "@/components/Post";
import { ScrollArea } from "@/components/ui/scroll-area";

const Index = () => {
  const stories = [
    { username: "Richard Tea", image: "/lovable-uploads/858179dd-be10-40b0-9933-0f49d697fab6.png", isLive: true },
    { username: "Quiche Hollandaise", image: "/placeholder.svg" },
    { username: "Benedict Cucumber", image: "/placeholder.svg" },
    { username: "Eggs Florentine", image: "/placeholder.svg", isLive: true },
    { username: "Toast Malone", image: "/placeholder.svg" },
  ];

  const posts = [
    {
      username: "Richard Tea",
      timeAgo: "2h",
      content: "Just finished a great coding session! #typescript #react",
      likes: 42,
      userAvatar: "/lovable-uploads/858179dd-be10-40b0-9933-0f49d697fab6.png",
      image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
    },
    {
      username: "Quiche Hollandaise",
      timeAgo: "5h",
      content: "Beautiful sunset today! 🌅",
      likes: 89,
      userAvatar: "/placeholder.svg",
      image: "https://images.unsplash.com/photo-1586791965591-15d8892f6dd6",
    },
  ];

  return (
    <div className="pb-20">
      {/* Stories Section */}
      <ScrollArea className="w-full whitespace-nowrap rounded-md border">
        <div className="flex w-max space-x-4 p-4">
          {stories.map((story, index) => (
            <StoryCard
              key={index}
              username={story.username}
              image={story.image}
              isLive={story.isLive}
            />
          ))}
        </div>
      </ScrollArea>

      {/* Posts Feed */}
      <div className="space-y-4 p-4">
        {posts.map((post, index) => (
          <Post key={index} {...post} />
        ))}
      </div>
    </div>
  );
};

export default Index;