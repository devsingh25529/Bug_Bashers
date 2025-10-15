import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Avatar } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Heart, MessageCircle, Share2, Send, Users, Gamepad2, UserPlus, Check } from 'lucide-react';
import { TicTacToe } from './games/TicTacToe';
import { MemoryMatch } from './games/MemoryMatch';
import { MoodQuiz } from './games/MoodQuiz';
import { BreathingGame } from './games/BreathingGame';

type Post = {
  id: number;
  author: string;
  avatar: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  category: string;
  groupId?: number;
};

type SupportGroup = {
  id: number;
  name: string;
  description: string;
  icon: string;
  members: number;
  posts: number;
  color: string;
  category: string;
};

const initialPosts: Post[] = [
  {
    id: 1,
    author: 'Sarah Johnson',
    avatar: '👩',
    time: '2 hours ago',
    content: 'Just completed my first week of daily meditation! Feeling more centered and peaceful. Anyone else on this journey? 🧘‍♀️',
    likes: 24,
    comments: 8,
    category: 'Meditation',
  },
  {
    id: 2,
    author: 'Mike Chen',
    avatar: '👨',
    time: '5 hours ago',
    content: 'Reminder: Drinking water is self-care too! I started tracking my intake and it made such a difference. 💧',
    likes: 31,
    comments: 12,
    category: 'Self-Care',
  },
  {
    id: 3,
    author: 'Emma Davis',
    avatar: '👩‍🦰',
    time: '1 day ago',
    content: 'Had a tough week but I am proud of myself for reaching out for help. Remember, its okay to not be okay. 💜',
    likes: 45,
    comments: 15,
    category: 'Support',
  },
  {
    id: 4,
    author: 'Alex Rodriguez',
    avatar: '👨‍🦱',
    time: '1 day ago',
    content: 'Started my morning with a 30-minute walk and it set such a positive tone for the day! Small steps count. 🚶‍♂️',
    likes: 19,
    comments: 6,
    category: 'Exercise',
  },
];

const supportGroups: SupportGroup[] = [
  {
    id: 1,
    name: 'Anxiety & Stress Management',
    description: 'A safe space for those dealing with anxiety and stress. Share coping strategies and support each other.',
    icon: '🧠',
    members: 1234,
    posts: 456,
    color: 'from-purple-100 to-blue-100',
    category: 'Mental Health',
  },
  {
    id: 2,
    name: 'Depression Support Circle',
    description: 'Connect with others who understand what you are going through. You are not alone.',
    icon: '💙',
    members: 987,
    posts: 321,
    color: 'from-blue-100 to-cyan-100',
    category: 'Mental Health',
  },
  {
    id: 3,
    name: 'Sleep & Insomnia Help',
    description: 'Share tips, experiences, and support for better sleep quality and overcoming insomnia.',
    icon: '😴',
    members: 756,
    posts: 234,
    color: 'from-indigo-100 to-purple-100',
    category: 'Physical Health',
  },
  {
    id: 4,
    name: 'Healthy Eating & Nutrition',
    description: 'Discuss nutrition, healthy recipes, and support each other in building better eating habits.',
    icon: '🥗',
    members: 1567,
    posts: 678,
    color: 'from-green-100 to-emerald-100',
    category: 'Physical Health',
  },
  {
    id: 5,
    name: 'Fitness & Exercise Motivation',
    description: 'Stay motivated with fellow fitness enthusiasts. Share workouts, progress, and encouragement.',
    icon: '💪',
    members: 2103,
    posts: 890,
    color: 'from-orange-100 to-red-100',
    category: 'Physical Health',
  },
  {
    id: 6,
    name: 'Mindfulness & Meditation',
    description: 'Practice mindfulness together, share meditation techniques, and grow in awareness.',
    icon: '🧘',
    members: 1432,
    posts: 567,
    color: 'from-pink-100 to-purple-100',
    category: 'Mental Health',
  },
  {
    id: 7,
    name: 'Chronic Pain Warriors',
    description: 'Support group for those living with chronic pain. Share experiences and coping strategies.',
    icon: '💊',
    members: 543,
    posts: 234,
    color: 'from-red-100 to-pink-100',
    category: 'Physical Health',
  },
  {
    id: 8,
    name: 'New Parents Support',
    description: 'Connect with other parents, share experiences, and support each other through parenthood.',
    icon: '👶',
    members: 876,
    posts: 345,
    color: 'from-yellow-100 to-orange-100',
    category: 'Life Stages',
  },
];

const groupPosts: { [key: number]: Post[] } = {
  1: [
    {
      id: 101,
      author: 'Lisa Anderson',
      avatar: '👩‍🦱',
      time: '1 hour ago',
      content: 'Tried the 4-7-8 breathing technique today during a panic attack. It really helped! Anyone else use breathing exercises?',
      likes: 15,
      comments: 7,
      category: 'Anxiety & Stress',
      groupId: 1,
    },
    {
      id: 102,
      author: 'James Wilson',
      avatar: '👨‍🦰',
      time: '3 hours ago',
      content: 'Remember: Progress is not linear. Having a rough day doesn\'t erase all your hard work. Be kind to yourself. 💜',
      likes: 28,
      comments: 12,
      category: 'Anxiety & Stress',
      groupId: 1,
    },
  ],
  2: [
    {
      id: 201,
      author: 'Maria Garcia',
      avatar: '👩',
      time: '2 hours ago',
      content: 'Today was hard, but I got out of bed and that\'s a win. Celebrating small victories. 💙',
      likes: 42,
      comments: 18,
      category: 'Depression Support',
      groupId: 2,
    },
  ],
  3: [
    {
      id: 301,
      author: 'Tom Roberts',
      avatar: '👨',
      time: '4 hours ago',
      content: 'Finally got 7 hours of sleep! Sticking to a bedtime routine really works. Here\'s what helped me...',
      likes: 23,
      comments: 9,
      category: 'Sleep & Insomnia',
      groupId: 3,
    },
  ],
};

export function SocialTab() {
  const [communityView, setCommunityView] = useState<'feed' | 'groups'>('feed');
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [newPost, setNewPost] = useState('');
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [joinedGroups, setJoinedGroups] = useState<Set<number>>(new Set([1, 2]));
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const [groupNewPost, setGroupNewPost] = useState('');

  const handlePostSubmit = () => {
    if (!newPost.trim()) return;

    const post: Post = {
      id: posts.length + 1,
      author: 'You',
      avatar: '😊',
      time: 'Just now',
      content: newPost,
      likes: 0,
      comments: 0,
      category: 'General',
    };

    setPosts([post, ...posts]);
    setNewPost('');
  };

  const handleGroupPostSubmit = () => {
    if (!groupNewPost.trim() || !selectedGroup) return;

    setGroupNewPost('');
    // In a real app, this would add to the group's posts
  };

  const handleLike = (postId: number) => {
    const newLikedPosts = new Set(likedPosts);
    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId);
      setPosts(posts.map((p) => (p.id === postId ? { ...p, likes: p.likes - 1 } : p)));
    } else {
      newLikedPosts.add(postId);
      setPosts(posts.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p)));
    }
    setLikedPosts(newLikedPosts);
  };

  const toggleGroupMembership = (groupId: number) => {
    const newJoinedGroups = new Set(joinedGroups);
    if (newJoinedGroups.has(groupId)) {
      newJoinedGroups.delete(groupId);
    } else {
      newJoinedGroups.add(groupId);
    }
    setJoinedGroups(newJoinedGroups);
  };

  return (
    <Tabs defaultValue="community" className="w-full">
      <TabsList className="grid w-full grid-cols-2 mb-6">
        <TabsTrigger value="community">
          <Users className="mr-2 h-4 w-4" />
          Community
        </TabsTrigger>
        <TabsTrigger value="games">
          <Gamepad2 className="mr-2 h-4 w-4" />
          Games
        </TabsTrigger>
      </TabsList>

      {/* Community Section */}
      <TabsContent value="community" className="mt-0">
        {/* Toggle between Feed and Groups */}
        <div className="flex gap-3 mb-6">
          <Button
            variant={communityView === 'feed' ? 'default' : 'outline'}
            onClick={() => setCommunityView('feed')}
            className="flex-1 transition-all duration-300"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Community Feed
          </Button>
          <Button
            variant={communityView === 'groups' ? 'default' : 'outline'}
            onClick={() => setCommunityView('groups')}
            className="flex-1 transition-all duration-300"
          >
            <Users className="mr-2 h-4 w-4" />
            Support Groups
          </Button>
        </div>

        {/* Community Feed View */}
        {communityView === 'feed' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-4">
              {/* Create Post Card */}
              <Card className="p-6">
                <h3 className="mb-4">Share with the Community</h3>
                <Textarea
                  placeholder="What's on your mind? Share your wellness journey..."
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  className="mb-4 min-h-[100px]"
                />
                <Button onClick={handlePostSubmit} className="w-full">
                  <Send className="mr-2 h-4 w-4" />
                  Post
                </Button>
              </Card>

              {/* Posts Feed */}
              {posts.map((post) => (
                <Card key={post.id} className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{post.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-sm text-gray-500">{post.time}</p>
                        </div>
                        <Badge variant="secondary">{post.category}</Badge>
                      </div>
                      <p className="text-gray-700 mb-4">{post.content}</p>
                      <div className="flex items-center gap-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLike(post.id)}
                          className={likedPosts.has(post.id) ? 'text-red-500' : ''}
                        >
                          <Heart
                            className={`mr-1 h-4 w-4 ${likedPosts.has(post.id) ? 'fill-red-500' : ''}`}
                          />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MessageCircle className="mr-1 h-4 w-4" />
                          {post.comments}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card className="p-6">
                <h3 className="mb-4">Community Guidelines</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>✓ Be kind and supportive</li>
                  <li>✓ Respect others' experiences</li>
                  <li>✓ Share your journey</li>
                  <li>✓ No medical advice</li>
                  <li>✓ Keep conversations positive</li>
                </ul>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50">
                <h3 className="mb-3">Active Members</h3>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <p className="text-sm text-gray-600">1,234 members online</p>
                </div>
                <p className="text-xs text-gray-500">Join the conversation!</p>
              </Card>

              <Card className="p-6">
                <h3 className="mb-3">Popular Topics</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge>Meditation</Badge>
                  <Badge>Self-Care</Badge>
                  <Badge>Exercise</Badge>
                  <Badge>Nutrition</Badge>
                  <Badge>Sleep</Badge>
                  <Badge>Support</Badge>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Support Groups View */}
        {communityView === 'groups' && (
          <div>
            {!selectedGroup ? (
              <div>
                <div className="mb-6">
                  <h2 className="mb-2">Support Groups</h2>
                  <p className="text-gray-600">
                    Join groups to connect with others who share similar experiences. All conversations are supportive and confidential.
                  </p>
                </div>

                {/* My Groups */}
                {joinedGroups.size > 0 && (
                  <div className="mb-8">
                    <h3 className="mb-4">My Groups ({joinedGroups.size})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {supportGroups
                        .filter((group) => joinedGroups.has(group.id))
                        .map((group) => (
                          <Card
                            key={group.id}
                            className={`p-6 bg-gradient-to-br ${group.color} border-2 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg`}
                            onClick={() => setSelectedGroup(group.id)}
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div className="text-4xl">{group.icon}</div>
                              <Badge variant="secondary">{group.category}</Badge>
                            </div>
                            <h3 className="mb-2">{group.name}</h3>
                            <p className="text-gray-600 text-sm mb-4">{group.description}</p>
                            <div className="flex items-center justify-between text-sm text-gray-600">
                              <div className="flex items-center gap-3">
                                <span>👥 {group.members.toLocaleString()}</span>
                                <span>💬 {group.posts}</span>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleGroupMembership(group.id);
                                }}
                                className="gap-1"
                              >
                                <Check className="h-3 w-3" />
                                Joined
                              </Button>
                            </div>
                          </Card>
                        ))}
                    </div>
                  </div>
                )}

                {/* All Groups */}
                <div>
                  <h3 className="mb-4">Discover Groups</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {supportGroups
                      .filter((group) => !joinedGroups.has(group.id))
                      .map((group) => (
                        <Card
                          key={group.id}
                          className={`p-6 bg-gradient-to-br ${group.color} transition-all duration-300 hover:scale-105 hover:shadow-lg`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="text-4xl">{group.icon}</div>
                            <Badge variant="secondary">{group.category}</Badge>
                          </div>
                          <h3 className="mb-2">{group.name}</h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                            {group.description}
                          </p>
                          <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                            <span>👥 {group.members.toLocaleString()} members</span>
                            <span>💬 {group.posts} posts</span>
                          </div>
                          <Button
                            onClick={() => toggleGroupMembership(group.id)}
                            variant="outline"
                            className="w-full transition-all duration-300 hover:scale-105"
                          >
                            <UserPlus className="mr-2 h-4 w-4" />
                            Join Group
                          </Button>
                        </Card>
                      ))}
                  </div>
                </div>
              </div>
            ) : (
              // Group Detail View
              <div>
                {(() => {
                  const group = supportGroups.find((g) => g.id === selectedGroup);
                  if (!group) return null;

                  return (
                    <div>
                      {/* Group Header */}
                      <Card className={`p-6 mb-6 bg-gradient-to-br ${group.color}`}>
                        <div className="flex items-start gap-4">
                          <div className="text-6xl">{group.icon}</div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h2 className="mb-1">{group.name}</h2>
                                <Badge variant="secondary" className="mb-2">
                                  {group.category}
                                </Badge>
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedGroup(null)}
                              >
                                ← Back to Groups
                              </Button>
                            </div>
                            <p className="text-gray-700 mb-4">{group.description}</p>
                            <div className="flex items-center gap-6 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {group.members.toLocaleString()} members
                              </span>
                              <span className="flex items-center gap-1">
                                <MessageCircle className="h-4 w-4" />
                                {group.posts} posts
                              </span>
                            </div>
                          </div>
                        </div>
                      </Card>

                      {/* Group Content */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 space-y-4">
                          {/* Create Group Post */}
                          <Card className="p-6">
                            <h3 className="mb-4">Share with the Group</h3>
                            <Textarea
                              placeholder="Share your thoughts, experiences, or ask for support..."
                              value={groupNewPost}
                              onChange={(e) => setGroupNewPost(e.target.value)}
                              className="mb-4 min-h-[100px]"
                            />
                            <Button onClick={handleGroupPostSubmit} className="w-full">
                              <Send className="mr-2 h-4 w-4" />
                              Post to Group
                            </Button>
                          </Card>

                          {/* Group Posts */}
                          {(groupPosts[selectedGroup] || []).map((post) => (
                            <Card key={post.id} className="p-6">
                              <div className="flex items-start gap-4">
                                <div className="text-4xl">{post.avatar}</div>
                                <div className="flex-1">
                                  <div className="flex items-start justify-between mb-2">
                                    <div>
                                      <p className="text-sm text-gray-500">{post.time}</p>
                                    </div>
                                  </div>
                                  <p className="text-gray-700 mb-4">{post.content}</p>
                                  <div className="flex items-center gap-4">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleLike(post.id)}
                                      className={likedPosts.has(post.id) ? 'text-red-500' : ''}
                                    >
                                      <Heart
                                        className={`mr-1 h-4 w-4 ${
                                          likedPosts.has(post.id) ? 'fill-red-500' : ''
                                        }`}
                                      />
                                      {post.likes}
                                    </Button>
                                    <Button variant="ghost" size="sm">
                                      <MessageCircle className="mr-1 h-4 w-4" />
                                      {post.comments}
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </Card>
                          ))}

                          {(!groupPosts[selectedGroup] ||
                            groupPosts[selectedGroup].length === 0) && (
                            <Card className="p-8 text-center">
                              <div className="text-5xl mb-4">💬</div>
                              <h3 className="mb-2">Start the Conversation</h3>
                              <p className="text-gray-600">
                                Be the first to share in this group! Your experiences can help others.
                              </p>
                            </Card>
                          )}
                        </div>

                        {/* Group Sidebar */}
                        <div className="space-y-4">
                          <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50">
                            <h3 className="mb-3">About This Group</h3>
                            <p className="text-sm text-gray-600 mb-4">
                              This is a safe, judgment-free space for members to share experiences,
                              offer support, and learn from each other.
                            </p>
                            <Button
                              variant="outline"
                              onClick={() => toggleGroupMembership(group.id)}
                              className="w-full"
                            >
                              {joinedGroups.has(group.id) ? (
                                <>
                                  <Check className="mr-2 h-4 w-4" />
                                  Leave Group
                                </>
                              ) : (
                                <>
                                  <UserPlus className="mr-2 h-4 w-4" />
                                  Join Group
                                </>
                              )}
                            </Button>
                          </Card>

                          <Card className="p-6">
                            <h3 className="mb-3">Group Rules</h3>
                            <ul className="space-y-2 text-sm text-gray-600">
                              <li>✓ Be respectful and supportive</li>
                              <li>✓ Share your experiences honestly</li>
                              <li>✓ No judgment or criticism</li>
                              <li>✓ Respect privacy and confidentiality</li>
                              <li>✓ Seek professional help when needed</li>
                            </ul>
                          </Card>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}
      </TabsContent>

      {/* Games Section */}
      <TabsContent value="games" className="mt-0">
        <div className="mb-6 text-center">
          <h2 className="mb-2">Wellness Games</h2>
          <p className="text-gray-600">Take a break and enjoy some relaxing games</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TicTacToe />
          <MemoryMatch />
          <MoodQuiz />
          <BreathingGame />
        </div>
      </TabsContent>
    </Tabs>
  );
}
