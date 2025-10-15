import { useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./components/ui/tabs";
import { LoginPage } from "./components/LoginPage";
import { HeroPresentation } from "./components/HeroPresentation";
import { MoodSelector } from "./components/MoodSelector";
import { MeditationTab } from "./components/MeditationTab";
import { SelfCareTab } from "./components/SelfCareTab";
import { ContactDocTab } from "./components/ContactDocTab";
import { TalkWithUsTab } from "./components/TalkWithUsTab";
import { SocialTab } from "./components/SocialTab";
import { BravoTag, useBravoTag } from "./components/BravoTag";
import { Heart, LogOut } from "lucide-react";
import { Button } from "./components/ui/button";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const { tags, showBravo, removeBravo } = useBravoTag();

  if (!isLoggedIn) {
    return <LoginPage onLogin={(data) => {
      setUserData(data);
      setIsLoggedIn(true);
      showBravo(`Welcome ${data.name}! Let's start your wellness journey! 🎉`, 'sparkles');
    }} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h1 className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              {userData ? `Welcome, ${userData.name}!` : 'Health Awareness'}
            </h1>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLoggedIn(false)}
              className="ml-auto transition-all duration-300 hover:scale-105 hover:border-red-400 hover:text-red-600"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Take care of your mental and physical wellbeing with
            our comprehensive health tools
          </p>
        </div>

        {/* Hero Presentation */}
        <HeroPresentation />

        {/* Mood Selector */}
        <MoodSelector onMoodSelect={() => showBravo('Mood check-in completed! 🎯', 'heart')} />

        {/* Tabs Section */}
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="meditation" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-8 h-auto">
              <TabsTrigger value="meditation" className="py-3">
                🧘 Meditation
              </TabsTrigger>
              <TabsTrigger value="selfcare" className="py-3">
                💖 Self Care Tips
              </TabsTrigger>
              <TabsTrigger value="social" className="py-3">
                👥 Social
              </TabsTrigger>
              <TabsTrigger value="doctor" className="py-3">
                👨‍⚕️ Contact with Doc
              </TabsTrigger>
              <TabsTrigger value="contact" className="py-3">
                💬 Talk with Us
              </TabsTrigger>
            </TabsList>

            <TabsContent value="meditation" className="mt-0">
              <MeditationTab />
            </TabsContent>

            <TabsContent value="selfcare" className="mt-0">
              <SelfCareTab 
                onGoalAchieved={(goalName) => showBravo(`${goalName} goal achieved! 🏆`, 'trophy')} 
              />
            </TabsContent>

            <TabsContent value="social" className="mt-0">
              <SocialTab />
            </TabsContent>

            <TabsContent value="doctor" className="mt-0">
              <ContactDocTab />
            </TabsContent>

            <TabsContent value="contact" className="mt-0">
              <TalkWithUsTab />
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-500 text-sm">
          <p>
            Your mental and physical health matters. Take it one
            day at a time. 💙
          </p>
        </div>
      </div>

      {/* Bravo Tags */}
      {tags.map((tag) => (
        <BravoTag
          key={tag.id}
          message={tag.message}
          icon={tag.icon}
          onClose={() => removeBravo(tag.id)}
        />
      ))}
    </div>
  );
}