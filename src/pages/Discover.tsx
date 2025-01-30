import { Search } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Discover = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const trendingTopics = [
    "TypeScript", "React", "Web Development", "UI Design", "Mobile Apps",
    "JavaScript", "CSS", "Tailwind", "Node.js", "Next.js"
  ];

  const suggestedContent = [
    {
      title: "Getting Started with React",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
      author: "React Master",
      views: "2.5k"
    },
    {
      title: "Modern Web Development",
      image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
      author: "Code Ninja",
      views: "1.8k"
    },
    {
      title: "UI/UX Best Practices",
      image: "https://images.unsplash.com/photo-1586791965591-15d8892f6dd6",
      author: "Design Guru",
      views: "3.2k"
    }
  ];

  return (
    <div className="pb-20 px-4">
      {/* Search Header */}
      <div className="sticky top-0 bg-white z-40 py-4">
        <div className="relative">
          <Input
            type="text"
            placeholder="Search topics, posts, or users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 w-full"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        </div>
      </div>

      {/* Trending Topics */}
      <section className="mt-6">
        <h2 className="text-lg font-semibold mb-3">Trending Topics</h2>
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex space-x-2 pb-2">
            {trendingTopics.map((topic, index) => (
              <button
                key={index}
                className="px-4 py-2 bg-sky-primary/10 text-sky-primary rounded-full hover:bg-sky-primary/20 transition-colors whitespace-nowrap"
              >
                #{topic}
              </button>
            ))}
          </div>
        </ScrollArea>
      </section>

      {/* Suggested Content */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold mb-4">Suggested for You</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {suggestedContent.map((content, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
            >
              <img
                src={content.image}
                alt={content.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{content.title}</h3>
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>{content.author}</span>
                  <span>{content.views} views</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* For demonstration of infinite scroll */}
      <div className="mt-8 text-center text-gray-500">
        <p>Scroll for more content...</p>
      </div>
    </div>
  );
};

export default Discover;