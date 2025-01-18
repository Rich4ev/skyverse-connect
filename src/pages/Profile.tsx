import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Settings, Grid, BookMarked } from "lucide-react";
import { Post } from "@/components/Post";

export const Profile = () => {
  // Placeholder data - in a real app this would come from an API
  const user = {
    name: "Sarah Wilson",
    username: "@sarahw",
    bio: "Digital creator | Photography enthusiast",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    stats: {
      posts: 245,
      followers: "10.5k",
      following: 562,
    },
  };

  console.log("Rendering Profile page for user:", user.username);

  return (
    <div className="container max-w-2xl mx-auto pb-20">
      {/* Profile Header */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-muted-foreground">{user.username}</p>
              <p className="mt-2 text-sm">{user.bio}</p>
            </div>
          </div>
          <button className="text-muted-foreground hover:text-foreground">
            <Settings className="h-6 w-6" />
          </button>
        </div>

        {/* Stats */}
        <Card className="mb-6">
          <CardContent className="grid grid-cols-3 gap-4 p-4">
            <div className="text-center">
              <p className="text-2xl font-bold">{user.stats.posts}</p>
              <p className="text-sm text-muted-foreground">Posts</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{user.stats.followers}</p>
              <p className="text-sm text-muted-foreground">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{user.stats.following}</p>
              <p className="text-sm text-muted-foreground">Following</p>
            </div>
          </CardContent>
        </Card>

        {/* Action Tabs */}
        <div className="flex justify-around mb-6 border-b">
          <button className="flex items-center gap-2 p-4 border-b-2 border-sky-primary text-sky-primary">
            <Grid className="h-5 w-5" />
            <span>Posts</span>
          </button>
          <button className="flex items-center gap-2 p-4 text-muted-foreground">
            <BookMarked className="h-5 w-5" />
            <span>Saved</span>
          </button>
        </div>

        {/* Posts Grid */}
        <div className="grid gap-4">
          <Post
            username="sarahw"
            avatar={user.avatar}
            image="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d"
            caption="Working on some new projects! #coding #developer"
            likes={124}
            comments={12}
            timeAgo="2h"
          />
          <Post
            username="sarahw"
            avatar={user.avatar}
            image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"
            caption="Beautiful sunset today 🌅 #photography"
            likes={89}
            comments={8}
            timeAgo="5h"
          />
        </div>
      </div>
    </div>
  );
};

export default Profile;