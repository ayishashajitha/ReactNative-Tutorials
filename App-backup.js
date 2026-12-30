import React, { useState, useCallback } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  FlatList,
  Image,
  Switch,
  ActivityIndicator,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Alert,
} from 'react-native';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const API = 'https://jsonplaceholder.typicode.com/posts';

// Sample community posts
const SAMPLE_POSTS = [
  {
    id: '101',
    userId: 1,
    username: 'Sophia Miller',
    category: 'Lifestyle',
    time: '12 min ago',
    title: 'A little reminder to slow down 🌷',
    body: 'Not every day needs to be productive. Sometimes taking a break, enjoying your coffee and appreciating the little things is enough.',
    avatar: 'https://i.pravatar.cc/150?img=47',
    likes: 128,
  },
  {
    id: '102',
    userId: 2,
    username: 'Daniel James',
    category: 'Technology',
    time: '35 min ago',
    title: 'Learning something new every day!',
    body: 'Started exploring mobile app development recently. It is amazing how a few lines of code can turn into something interactive.',
    avatar: 'https://i.pravatar.cc/150?img=12',
    likes: 86,
  },
  {
    id: '103',
    userId: 3,
    username: 'Emma Wilson',
    category: 'Photography',
    time: '1 hour ago',
    title: 'Little moments, big memories 📸',
    body: 'Found beauty in the simplest things today. A beautiful sky, a quiet afternoon and a camera.',
    avatar: 'https://i.pravatar.cc/150?img=44',
    likes: 204,
  },
  {
    id: '104',
    userId: 4,
    username: 'Noah Carter',
    category: 'Travel',
    time: '2 hours ago',
    title: 'Weekend adventures ✨',
    body: 'Exploring new places always reminds me how much there is to discover. Adding another destination to my list!',
    avatar: 'https://i.pravatar.cc/150?img=14',
    likes: 156,
  },
  {
    id: '105',
    userId: 5,
    username: 'Olivia Brown',
    category: 'Lifestyle',
    time: '3 hours ago',
    title: 'Making ordinary days special',
    body: 'A fresh playlist, a good book and some peaceful time. That is my idea of a perfect afternoon.',
    avatar: 'https://i.pravatar.cc/150?img=49',
    likes: 92,
  },
];

const CATEGORIES = [
  'All',
  'Lifestyle',
  'Technology',
  'Photography',
  'Travel',
];

const COLORS = {
  coral: '#E8795D',
  peach: '#FFE9DF',
  cream: '#FFF7F2',
  dark: '#302725',
  muted: '#8B7770',
  border: '#F2E3DC',
  white: '#FFFFFF',
};

export default function App() {
  // Authentication
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Navigation
  const [activeTab, setActiveTab] = useState('Home');

  // Theme
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  // Posts
  const [posts, setPosts] = useState(SAMPLE_POSTS);
  const [likedPosts, setLikedPosts] = useState([]);
  const [savedPosts, setSavedPosts] = useState([]);

  // Search and category
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Create post
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const [posting, setPosting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [currentUser, setCurrentUser] = useState('');

  const colors = darkMode
    ? {
        background: '#1D1B1B',
        card: '#2B2726',
        text: '#FFFFFF',
        muted: '#B9AEAA',
        border: '#443B38',
        input: '#352F2D',
        soft: '#49302A',
      }
    : {
        background: COLORS.cream,
        card: COLORS.white,
        text: COLORS.dark,
        muted: COLORS.muted,
        border: COLORS.border,
        input: '#FFF9F6',
        soft: COLORS.peach,
      };

  // Fetch posts from API
  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(API);

      if (!response.ok) {
        throw new Error('Unable to load posts');
      }

      const data = await response.json();

      const apiPosts = data.slice(0, 10).map((item, index) => ({
        id: `api-${item.id}`,
        userId: item.userId,
        username: [
          'Ava Thompson',
          'Liam Anderson',
          'Mia Johnson',
          'Ethan Davis',
          'Isabella Moore',
        ][index % 5],
        category: CATEGORIES[1 + (index % 4)],
        time: `${index + 1} hours ago`,
        title: item.title,
        body: item.body,
        avatar: `https://i.pravatar.cc/150?img=${20 + index}`,
        likes: 20 + index * 7,
      }));

      setPosts(previous => {
        const sampleIds = SAMPLE_POSTS.map(post => post.id);

        const existingSamples = previous.filter(post =>
          sampleIds.includes(post.id)
        );

        const existingCreated = previous.filter(post =>
          !sampleIds.includes(post.id) &&
          !String(post.id).startsWith('api-')
        );

        return [
          ...existingCreated,
          ...existingSamples,
          ...apiPosts,
        ];
      });
    } catch (error) {
      console.log('GET error:', error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Login
  const handleLogin = navigation => {
    if (!username.trim() || !password.trim()) {
      setLoginError('Please enter your username and password.');
      return;
    }

    if (password.length < 6) {
      setLoginError('Password must contain at least 6 characters.');
      return;
    }

    const name = username.trim();

    setCurrentUser(name);
    setUsername('');
    setPassword('');
    setLoginError('');
    setActiveTab('Home');

    fetchPosts();

    navigation.replace('Main', {
      username: name,
    });
  };

  // Logout
  const handleLogout = navigation => {
    setCurrentUser('');
    setActiveTab('Home');
    setLikedPosts([]);
    setSavedPosts([]);

    navigation.replace('Login');
  };

  // Like and unlike
  const toggleLike = id => {
    setLikedPosts(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  // Bookmark
  const toggleSave = id => {
    setSavedPosts(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  // Create a post
  const createPost = async () => {
    if (!postTitle.trim() || !postBody.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter both a title and description.'
      );
      return;
    }

    try {
      setPosting(true);

      const response = await fetch(API, {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          title: postTitle.trim(),
          body: postBody.trim(),
          userId: 1,
        }),
      });

      if (!response.ok) {
        throw new Error('Post creation failed');
      }

      const result = await response.json();

      const newPost = {
        id: `created-${Date.now()}`,
        userId: 1,
        username: currentUser,
        category: 'Lifestyle',
        time: 'Just now',
        title: postTitle.trim(),
        body: postBody.trim(),
        avatar: 'https://i.pravatar.cc/150?img=32',
        likes: 0,
        apiId: result.id,
      };

      setPosts(previous => [newPost, ...previous]);

      setPostTitle('');
      setPostBody('');
      setActiveTab('Home');

      Alert.alert('Published!', 'Your post has been added to the feed.');
    } catch (error) {
      console.log(error.message);

      Alert.alert(
        'Something went wrong',
        'Unable to publish your post. Please try again.'
      );
    } finally {
      setPosting(false);
    }
  };

  // Refresh
  const refreshPosts = async () => {
    setRefreshing(true);
    await fetchPosts();
  };

  // Filter posts
  const filteredPosts = posts.filter(post => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.body.toLowerCase().includes(search.toLowerCase()) ||
      post.username.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Shared post card
  const PostCard = ({ item }) => {
    const isLiked = likedPosts.includes(item.id);
    const isSaved = savedPosts.includes(item.id);

    return (
      <View
        style={[
          styles.postCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
      >
        {/* User information */}
        <View style={styles.postHeader}>
          <Image
            source={{ uri: item.avatar }}
            style={styles.avatar}
          />

          <View style={styles.userDetails}>
            <Text style={[styles.username, { color: colors.text }]}>
              {item.username}
            </Text>

            <Text style={[styles.postTime, { color: colors.muted }]}>
              {item.time}
            </Text>
          </View>

          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>
              {item.category}
            </Text>
          </View>
        </View>

        {/* Post content */}
        <Text style={[styles.postTitle, { color: colors.text }]}>
          {item.title}
        </Text>

        <Text style={[styles.postBody, { color: colors.muted }]}>
          {item.body}
        </Text>

        <View
          style={[
            styles.postDivider,
            { backgroundColor: colors.border },
          ]}
        />

        {/* Post actions */}
        <View style={styles.postActions}>
          <Pressable
            style={styles.actionButton}
            onPress={() => toggleLike(item.id)}
          >
            <Text style={styles.actionIcon}>
              {isLiked ? '❤️' : '🤍'}
            </Text>

            <Text
              style={[
                styles.actionText,
                {
                  color: isLiked ? COLORS.coral : colors.muted,
                },
              ]}
            >
              {item.likes + (isLiked ? 1 : 0)} Likes
            </Text>
          </Pressable>

          <Pressable
            style={styles.actionButton}
            onPress={() => {
              Alert.alert(
                'Comments',
                'Comment functionality can be added in the next update.'
              );
            }}
          >
            <Text style={styles.actionIcon}>💬</Text>

            <Text style={[styles.actionText, { color: colors.muted }]}>
              Comment
            </Text>
          </Pressable>

          <Pressable
            style={styles.actionButton}
            onPress={() => toggleSave(item.id)}
          >
            <Text style={styles.actionIcon}>
              {isSaved ? '🔖' : '📑'}
            </Text>

            <Text style={[styles.actionText, { color: colors.muted }]}>
              {isSaved ? 'Saved' : 'Save'}
            </Text>
          </Pressable>
        </View>
      </View>
    );
  };

  // Login screen
  const LoginScreen = ({ navigation }) => (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar
        barStyle={darkMode ? 'light-content' : 'dark-content'}
      />

      <ScrollView
        contentContainerStyle={styles.loginContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.loginLogo}>
          <Text style={styles.logoIcon}>✦</Text>
        </View>

        <Text style={styles.brandName}>Bloom.</Text>

        <Text style={[styles.loginSubtitle, { color: colors.muted }]}>
          A little space to share your world.
        </Text>

        <View
          style={[
            styles.loginCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.loginHeading, { color: colors.text }]}>
            Welcome back!
          </Text>

          <Text style={[styles.loginDescription, { color: colors.muted }]}>
            Sign in to continue your journey.
          </Text>

          <Text style={[styles.label, { color: colors.text }]}>
            Username
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
            placeholder="Enter username"
            placeholderTextColor={colors.muted}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <Text style={[styles.label, { color: colors.text }]}>
            Password
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
            placeholder="Enter password"
            placeholderTextColor={colors.muted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {loginError !== '' && (
            <Text style={styles.errorText}>{loginError}</Text>
          )}

          <Pressable
            style={styles.loginButton}
            onPress={() => handleLogin(navigation)}
          >
            <Text style={styles.loginButtonText}>
              Get Started  →
            </Text>
          </Pressable>

          <Text style={[styles.loginHint, { color: colors.muted }]}>
            Demo access · Use any username and a password of 6+ characters.
          </Text>
        </View>

        <Text style={[styles.loginFooter, { color: colors.muted }]}>
          Made for little moments ✨
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );

  // Home screen
  const HomeScreen = () => (
    <View style={styles.flex}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshPosts}
            tintColor={COLORS.coral}
          />
        }
        contentContainerStyle={styles.homeContent}
      >
        <View style={styles.homeHeader}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.muted }]}>
              YOUR LITTLE COMMUNITY
            </Text>

            <Text style={[styles.homeHeading, { color: colors.text }]}>
              Hello, {currentUser} 👋
            </Text>

            <Text style={[styles.homeSubtitle, { color: colors.muted }]}>
              What's happening today?
            </Text>
          </View>

          <View style={styles.headerDecoration}>
            <Text style={styles.headerEmoji}>🌷</Text>
          </View>
        </View>

        {/* Search */}
        <View
          style={[
            styles.searchBox,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search posts or people..."
            placeholderTextColor={colors.muted}
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Text style={{ color: colors.muted, fontSize: 18 }}>
                ×
              </Text>
            </Pressable>
          )}
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Explore topics
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={{ paddingRight: 20 }}
        >
          {CATEGORIES.map(category => {
            const selected = selectedCategory === category;

            return (
              <Pressable
                key={category}
                style={[
                  styles.categoryButton,
                  {
                    backgroundColor: selected
                      ? COLORS.coral
                      : colors.card,
                    borderColor: selected
                      ? COLORS.coral
                      : colors.border,
                  },
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color: selected ? '#FFFFFF' : colors.muted,
                    },
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Feed heading */}
        <View style={styles.feedHeading}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Your feed
            </Text>

            <Text style={[styles.feedSubtitle, { color: colors.muted }]}>
              Stories from your community
            </Text>
          </View>

          <Text style={styles.feedDecoration}>✦</Text>
        </View>

        {loading && (
          <ActivityIndicator
            size="small"
            color={COLORS.coral}
            style={{ marginVertical: 15 }}
          />
        )}

        {filteredPosts.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🌼</Text>

            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              Nothing here yet
            </Text>

            <Text style={[styles.emptySubtitle, { color: colors.muted }]}>
              Try another search or category.
            </Text>
          </View>
        ) : (
          filteredPosts.map(item => (
            <PostCard key={item.id} item={item} />
          ))
        )}

        <Text style={[styles.endMessage, { color: colors.muted }]}>
          You've reached the end ✨
        </Text>
      </ScrollView>
    </View>
  );

  // Create screen
  const CreateScreen = () => (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.createContent}
      >
        <Text style={[styles.eyebrow, { color: colors.muted }]}>
          EXPRESS YOURSELF
        </Text>

        <Text style={[styles.pageHeading, { color: colors.text }]}>
          Create something ✨
        </Text>

        <Text style={[styles.pageSubtitle, { color: colors.muted }]}>
          Your thoughts deserve a little space.
        </Text>

        <View
          style={[
            styles.createCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.createUser}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/150?img=32' }}
              style={styles.avatar}
            />

            <View>
              <Text style={[styles.username, { color: colors.text }]}>
                {currentUser}
              </Text>

              <Text style={[styles.postTime, { color: colors.muted }]}>
                Creating a new post
              </Text>
            </View>
          </View>

          <Text style={[styles.label, { color: colors.text }]}>
            Post title
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
            placeholder="Give your post a title..."
            placeholderTextColor={colors.muted}
            value={postTitle}
            onChangeText={setPostTitle}
          />

          <Text style={[styles.label, { color: colors.text }]}>
            Your thoughts
          </Text>

          <TextInput
            style={[
              styles.input,
              styles.descriptionInput,
              {
                backgroundColor: colors.input,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
            placeholder="Write something interesting..."
            placeholderTextColor={colors.muted}
            multiline
            textAlignVertical="top"
            value={postBody}
            onChangeText={setPostBody}
          />

          <View style={styles.characterCount}>
            <Text style={[styles.postTime, { color: colors.muted }]}>
              Share something positive 🌷
            </Text>

            <Text style={[styles.postTime, { color: colors.muted }]}>
              {postBody.length} characters
            </Text>
          </View>

          <Pressable
            style={[
              styles.publishButton,
              { opacity: posting ? 0.6 : 1 },
            ]}
            onPress={createPost}
            disabled={posting}
          >
            {posting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.publishButtonText}>
                Publish Post  →
              </Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );

  // Saved screen
  const SavedScreen = () => {
    const savedItems = posts.filter(post =>
      savedPosts.includes(post.id)
    );

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.savedContent}
      >
        <Text style={[styles.eyebrow, { color: colors.muted }]}>
          YOUR COLLECTION
        </Text>

        <Text style={[styles.pageHeading, { color: colors.text }]}>
          Saved posts 🔖
        </Text>

        <Text style={[styles.pageSubtitle, { color: colors.muted }]}>
          The things you want to come back to.
        </Text>

        {savedItems.length === 0 ? (
          <View
            style={[
              styles.emptySavedCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={styles.emptyEmoji}>📚</Text>

            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              Your collection is empty
            </Text>

            <Text style={[styles.emptySubtitle, { color: colors.muted }]}>
              Bookmark posts from your feed and find them here.
            </Text>

            <Pressable
              style={styles.discoverButton}
              onPress={() => setActiveTab('Home')}
            >
              <Text style={styles.discoverButtonText}>
                Discover posts
              </Text>
            </Pressable>
          </View>
        ) : (
          savedItems.map(item => (
            <PostCard key={item.id} item={item} />
          ))
        )}
      </ScrollView>
    );
  };

  // Profile screen
  const ProfileScreen = ({ navigation }) => {
    const ownPosts = posts.filter(
      post => post.username === currentUser
    );

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.profileContent}
      >
        <Text style={[styles.eyebrow, { color: colors.muted }]}>
          YOUR SPACE
        </Text>

        <Text style={[styles.pageHeading, { color: colors.text }]}>
          My Profile
        </Text>

        <View
          style={[
            styles.profileCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Image
            source={{ uri: 'https://i.pravatar.cc/150?img=32' }}
            style={styles.profileAvatar}
          />

          <Text style={[styles.profileName, { color: colors.text }]}>
            {currentUser}
          </Text>

          <Text style={[styles.profileHandle, { color: colors.muted }]}>
            @{currentUser.toLowerCase().replace(/\s/g, '_')}
          </Text>

          <Text style={[styles.profileBio, { color: colors.muted }]}>
            Here to share ideas, stories and little moments. 🌷
          </Text>

          <View style={styles.profileStats}>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.text }]}>
                {ownPosts.length}
              </Text>

              <Text style={[styles.statLabel, { color: colors.muted }]}>
                Posts
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.text }]}>
                {likedPosts.length}
              </Text>

              <Text style={[styles.statLabel, { color: colors.muted }]}>
                Likes
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.text }]}>
                {savedPosts.length}
              </Text>

              <Text style={[styles.statLabel, { color: colors.muted }]}>
                Saved
              </Text>
            </View>
          </View>
        </View>

        {/* Preferences */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Preferences
        </Text>

        <View
          style={[
            styles.preferenceCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceIcon}>
              <Text>🔔</Text>
            </View>

            <View style={styles.preferenceInfo}>
              <Text style={[styles.preferenceTitle, { color: colors.text }]}>
                Notifications
              </Text>

              <Text style={[styles.preferenceSubtitle, { color: colors.muted }]}>
                Stay updated
              </Text>
            </View>

            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{
                false: '#D9D0CC',
                true: COLORS.coral,
              }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View
            style={[
              styles.preferenceDivider,
              { backgroundColor: colors.border },
            ]}
          />

          <View style={styles.preferenceRow}>
            <View style={styles.preferenceIcon}>
              <Text>🌙</Text>
            </View>

            <View style={styles.preferenceInfo}>
              <Text style={[styles.preferenceTitle, { color: colors.text }]}>
                Dark Mode
              </Text>

              <Text style={[styles.preferenceSubtitle, { color: colors.muted }]}>
                Change app appearance
              </Text>
            </View>

            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{
                false: '#D9D0CC',
                true: COLORS.coral,
              }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* Account */}
        <Pressable
          style={[
            styles.logoutButton,
            { borderColor: colors.border },
          ]}
          onPress={() => handleLogout(navigation)}
        >
          <Text style={styles.logoutButtonText}>
            Log Out  →
          </Text>
        </Pressable>

        <Text style={[styles.profileFooter, { color: colors.muted }]}>
          Bloom. · Your little community
        </Text>
      </ScrollView>
    );
  };

  // Bottom navigation
  const BottomNavigation = () => {
    const tabs = [
      { id: 'Home', icon: '⌂', label: 'Home' },
      { id: 'Create', icon: '＋', label: 'Create' },
      { id: 'Saved', icon: '▤', label: 'Saved' },
      { id: 'Profile', icon: '◉', label: 'Profile' },
    ];

    return (
      <View
        style={[
          styles.bottomNavigation,
          {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
          },
        ]}
      >
        {tabs.map(tab => {
          const active = activeTab === tab.id;

          return (
            <Pressable
              key={tab.id}
              style={styles.bottomTab}
              onPress={() => setActiveTab(tab.id)}
            >
              <View
                style={[
                  styles.tabIconContainer,
                  active && { backgroundColor: colors.soft },
                ]}
              >
                <Text
                  style={[
                    styles.tabIcon,
                    {
                      color: active ? COLORS.coral : colors.muted,
                    },
                  ]}
                >
                  {tab.icon}
                </Text>
              </View>

              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: active ? COLORS.coral : colors.muted,
                  },
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    );
  };

  // Main screen
  const MainScreen = ({ route, navigation }) => {
    const name = route.params?.username || currentUser;

    return (
      <View
        style={[
          styles.mainContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <StatusBar
          barStyle={darkMode ? 'light-content' : 'dark-content'}
          backgroundColor={colors.background}
        />

        <View style={styles.mainBody}>
          {activeTab === 'Home' && HomeScreen()}

          {activeTab === 'Create' && CreateScreen()}

          {activeTab === 'Saved' && SavedScreen()}

          {activeTab === 'Profile' &&
            ProfileScreen({ navigation })}
        </View>

        <BottomNavigation />
      </View>
    );
  };

  // Root navigation
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.card,
          },

          headerTintColor: colors.text,

          headerTitleStyle: {
            fontWeight: '800',
            fontSize: 16,
          },

          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen
          name="Login"
          options={{
            headerShown: false,
          }}
        >
          {({ navigation }) =>
            LoginScreen({ navigation })
          }
        </Stack.Screen>

        <Stack.Screen
          name="Main"
          options={({ route }) => ({
            title: `Bloom. · ${route.params?.username || 'Welcome'}`,
            headerBackVisible: false,
            gestureEnabled: false,
          })}
        >
          {({ route, navigation }) =>
            MainScreen({ route, navigation })
          }
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// =====================================
// STYLES
// =====================================

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  mainContainer: {
    flex: 1,
  },

  mainBody: {
    flex: 1,
  },

  // LOGIN

  loginContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 35,
  },

  loginLogo: {
    width: 72,
    height: 72,
    borderRadius: 25,
    backgroundColor: COLORS.peach,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 15,
  },

  logoIcon: {
    fontSize: 37,
    color: COLORS.coral,
  },

  brandName: {
    fontSize: 36,
    fontWeight: '900',
    color: COLORS.coral,
    textAlign: 'center',
    letterSpacing: -1,
  },

  loginSubtitle: {
    textAlign: 'center',
    fontSize: 13,
    marginTop: 8,
    marginBottom: 35,
  },

  loginCard: {
    padding: 23,
    borderRadius: 25,
    borderWidth: 1,
  },

  loginHeading: {
    fontSize: 23,
    fontWeight: '800',
  },

  loginDescription: {
    fontSize: 12,
    marginTop: 7,
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 9,
    marginTop: 17,
  },

  input: {
    height: 51,
    borderRadius: 13,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 14,
  },

  descriptionInput: {
    height: 150,
    paddingTop: 15,
  },

  errorText: {
    color: '#D94D4D',
    fontSize: 12,
    marginTop: 10,
  },

  loginButton: {
    height: 53,
    borderRadius: 14,
    backgroundColor: COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },

  loginHint: {
    fontSize: 10,
    textAlign: 'center',
    marginTop: 17,
    lineHeight: 17,
  },

  loginFooter: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 25,
  },

  // HOME

  homeContent: {
    paddingTop: 24,
    paddingHorizontal: 19,
    paddingBottom: 30,
  },

  homeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 23,
  },

  eyebrow: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 9,
  },

  homeHeading: {
    fontSize: 25,
    fontWeight: '900',
  },

  homeSubtitle: {
    fontSize: 12,
    marginTop: 6,
  },

  headerDecoration: {
    width: 53,
    height: 53,
    borderRadius: 19,
    backgroundColor: COLORS.peach,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerEmoji: {
    fontSize: 26,
  },

  searchBox: {
    height: 51,
    borderWidth: 1,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 26,
  },

  searchIcon: {
    fontSize: 25,
    color: COLORS.coral,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 13,
    height: '100%',
  },

  sectionHeader: {
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },

  categoryScroll: {
    marginBottom: 26,
    flexGrow: 0,
  },

  categoryButton: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 9,
  },

  categoryText: {
    fontSize: 11,
    fontWeight: '700',
  },

  feedHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },

  feedSubtitle: {
    fontSize: 11,
    marginTop: 5,
  },

  feedDecoration: {
    fontSize: 23,
    color: COLORS.coral,
  },

  // POSTS

  postCard: {
    borderRadius: 21,
    borderWidth: 1,
    padding: 17,
    marginBottom: 15,
  },

  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  avatar: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: COLORS.peach,
  },

  userDetails: {
    flex: 1,
    marginLeft: 11,
  },

  username: {
    fontSize: 13,
    fontWeight: '800',
  },

  postTime: {
    fontSize: 10,
    marginTop: 4,
  },

  categoryBadge: {
    backgroundColor: COLORS.peach,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },

  categoryBadgeText: {
    color: COLORS.coral,
    fontSize: 9,
    fontWeight: '800',
  },

  postTitle: {
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 23,
    marginBottom: 9,
  },

  postBody: {
    fontSize: 12,
    lineHeight: 20,
  },

  postDivider: {
    height: 1,
    marginVertical: 16,
  },

  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 3,
  },

  actionIcon: {
    fontSize: 16,
    marginRight: 6,
  },

  actionText: {
    fontSize: 10,
    fontWeight: '700',
  },

  // CREATE

  createContent: {
    paddingHorizontal: 20,
    paddingTop: 27,
    paddingBottom: 35,
  },

  pageHeading: {
    fontSize: 27,
    fontWeight: '900',
    marginBottom: 7,
  },

  pageSubtitle: {
    fontSize: 12,
    lineHeight: 19,
    marginBottom: 25,
  },

  createCard: {
    borderRadius: 22,
    padding: 19,
    borderWidth: 1,
  },

  createUser: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  characterCount: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  publishButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },

  publishButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  // SAVED

  savedContent: {
    paddingHorizontal: 20,
    paddingTop: 27,
    paddingBottom: 30,
  },

  emptySavedCard: {
    borderRadius: 22,
    padding: 27,
    borderWidth: 1,
    alignItems: 'center',
    marginTop: 15,
  },

  emptyEmoji: {
    fontSize: 43,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
  },

  emptySubtitle: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
  },

  discoverButton: {
    backgroundColor: COLORS.coral,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 13,
    marginTop: 20,
  },

  discoverButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },

  // PROFILE

  profileContent: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 35,
  },

  profileCard: {
    borderRadius: 23,
    borderWidth: 1,
    alignItems: 'center',
    padding: 23,
    marginTop: 12,
    marginBottom: 25,
  },

  profileAvatar: {
    width: 85,
    height: 85,
    borderRadius: 29,
    marginBottom: 14,
    backgroundColor: COLORS.peach,
  },

  profileName: {
    fontSize: 20,
    fontWeight: '900',
  },

  profileHandle: {
    fontSize: 12,
    marginTop: 5,
  },

  profileBio: {
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 15,
    paddingHorizontal: 10,
  },

  profileStats: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 24,
  },

  statItem: {
    alignItems: 'center',
    flex: 1,
  },

  statNumber: {
    fontSize: 19,
    fontWeight: '900',
  },

  statLabel: {
    fontSize: 10,
    marginTop: 5,
  },

  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: COLORS.border,
  },

  preferenceCard: {
    borderRadius: 19,
    borderWidth: 1,
    paddingHorizontal: 15,
    marginTop: 15,
  },

  preferenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },

  preferenceIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.peach,
    justifyContent: 'center',
    alignItems: 'center',
  },

  preferenceInfo: {
    flex: 1,
    marginLeft: 12,
  },

  preferenceTitle: {
    fontSize: 13,
    fontWeight: '800',
  },

  preferenceSubtitle: {
    fontSize: 10,
    marginTop: 4,
  },

  preferenceDivider: {
    height: 1,
  },

  logoutButton: {
    borderWidth: 1,
    borderRadius: 14,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
  },

  logoutButtonText: {
    color: COLORS.coral,
    fontSize: 13,
    fontWeight: '800',
  },

  profileFooter: {
    textAlign: 'center',
    fontSize: 10,
    marginTop: 22,
  },

  // EMPTY STATES

  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },

  emptySubtitle: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
  },

  endMessage: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 10,
  },

  // BOTTOM NAVIGATION

  bottomNavigation: {
    height: Platform.OS === 'ios' ? 83 : 69,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 15 : 4,
  },

  bottomTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabIconContainer: {
    width: 43,
    height: 33,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 3,
  },

  tabIcon: {
    fontSize: 21,
    fontWeight: '700',
  },

  tabLabel: {
    fontSize: 10,
    fontWeight: '700',
  },
});