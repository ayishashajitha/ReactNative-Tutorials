import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import React, { createContext, useContext, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Switch,
  StatusBar,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const RootStack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();

const BloomContext = createContext(null);
const useBloom = () => useContext(BloomContext);

// COLOURS
const LIGHT = {
  coral: '#E8795D',
  peach: '#FFE9DF',
  cream: '#FFF7F2',
  dark: '#302725',
  muted: '#8B7770',
  border: '#F2E3DC',
  white: '#FFFFFF',
};

const DARK = {
  coral: '#E8795D',
  peach: '#49302A',
  cream: '#1D1B1B',
  dark: '#FFFFFF',
  muted: '#B9AEAA',
  border: '#443B38',
  white: '#2B2726',
};

// SAMPLE POSTS
const INITIAL_POSTS = [
  {
    id: '1',
    username: 'Maya',
    title: 'Small moments make beautiful memories ✨',
    description: 'Sometimes the simplest days become our favourite memories.',
    category: 'Lifestyle',
    time: '2 hours ago',
    likes: 24,
    liked: false,
    saved: false,
  },
  {
    id: '2',
    username: 'Ryan',
    title: 'Learning something new every day 💻',
    description: 'Exploring new technologies and improving my coding skills.',
    category: 'Technology',
    time: '4 hours ago',
    likes: 18,
    liked: false,
    saved: false,
  },
  {
    id: '3',
    username: 'Aisha',
    title: 'A little escape from the busy world 🌿',
    description: 'Finding peace in nature and enjoying the little things.',
    category: 'Travel',
    time: 'Yesterday',
    likes: 32,
    liked: false,
    saved: false,
  },
];

// REUSABLE COMPONENTS
function Avatar({ name, size = 43, backgroundColor }) {
  const initial = (name || 'U').charAt(0).toUpperCase();

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor,
        },
      ]}
    >
      <Text
        style={{
          color: '#E8795D',
          fontSize: size * 0.42,
          fontWeight: '800',
        }}
      >
        {initial}
      </Text>
    </View>
  );
}

function openParentDrawer(navigation) {
  let currentNavigation = navigation;

  while (currentNavigation) {
    if (typeof currentNavigation.toggleDrawer === 'function') {
      currentNavigation.toggleDrawer();
      return;
    }

    currentNavigation = currentNavigation.getParent?.();
  }
}

function MenuButton({ navigation, color = LIGHT.dark }) {
  return (
    <TouchableOpacity
      onPress={() => openParentDrawer(navigation)}
      style={styles.menuButton}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel="Open navigation menu"
    >
      <Ionicons name="menu-outline" size={27} color={color} />
    </TouchableOpacity>
  );
}

function ScreenHeader({ title, navigation, theme }) {
  return (
    <View
      style={[
        styles.screenHeader,
        { borderBottomColor: theme.border },
      ]}
    >
      <MenuButton navigation={navigation} color={theme.dark} />

      <Text style={[styles.screenHeaderTitle, { color: theme.dark }]}>
        {title}
      </Text>

      <View style={{ width: 42 }} />
    </View>
  );
}

// LOGIN SCREEN
function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin() {
    const cleanUsername = username.trim();

    if (!cleanUsername || !password.trim()) {
      Alert.alert(
        'Missing Details',
        'Please enter your username and password.'
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Invalid Password',
        'Password must contain at least 6 characters.'
      );
      return;
    }

    navigation.replace('Main', {
      username: cleanUsername,
    });
  }

  return (
    <View style={styles.loginContainer}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.loginContent}>
        <Text style={styles.logo}>✿</Text>

        <Text style={styles.appTitle}>Bloom.</Text>

        <Text style={styles.subtitle}>
          A little space to share your world.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your username"
          placeholderTextColor={LIGHT.muted}
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
        />

        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor={LIGHT.muted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          returnKeyType="done"
          onSubmitEditing={handleLogin}
        />

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleLogin}
          activeOpacity={0.75}
        >
          <Text style={styles.primaryButtonText}>
            Login
          </Text>
        </TouchableOpacity>

        <Text style={styles.loginHint}>
          Demo login: Use any username and a password with 6 or more characters.
        </Text>
      </View>
    </View>
  );
}

// POST CARD
function PostCard({
  item,
  theme,
  onLike,
  onSave,
  onOpen,
}) {
  return (
    <View
      style={[
        styles.postCard,
        {
          backgroundColor: theme.white,
          borderColor: theme.border,
        },
      ]}
    >
      <View style={styles.postHeader}>
        <Avatar
          name={item.username}
          backgroundColor={theme.peach}
        />

        <View style={styles.userDetails}>
          <Text style={[styles.username, { color: theme.dark }]}>
            {item.username}
          </Text>

          <Text style={[styles.postTime, { color: theme.muted }]}>
            {item.time}
          </Text>
        </View>

        <Text style={styles.categoryTag}>
          {item.category}
        </Text>
      </View>

      <TouchableOpacity
        onPress={onOpen}
        activeOpacity={0.8}
      >
        <Text style={[styles.postTitle, { color: theme.dark }]}>
          {item.title}
        </Text>

        <Text style={[styles.postDescription, { color: theme.muted }]}>
          {item.description}
        </Text>

        <Text style={[styles.readMore, { color: theme.coral }]}>
          View post details →
        </Text>
      </TouchableOpacity>

      <View
        style={[
          styles.postActions,
          { borderTopColor: theme.border },
        ]}
      >
        <TouchableOpacity
          onPress={onLike}
          accessibilityRole="button"
        >
          <Text
            style={[
              styles.actionText,
              {
                color: item.liked
                  ? theme.coral
                  : theme.muted,
              },
            ]}
          >
            {item.liked ? '♥' : '♡'} {item.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              'Comments',
              'Comments can be added in a future update.'
            )
          }
        >
          <Text style={[styles.actionText, { color: theme.muted }]}>
            ◯ Comment
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onSave}
          accessibilityRole="button"
        >
          <Text
            style={[
              styles.actionText,
              {
                color: item.saved
                  ? theme.coral
                  : theme.muted,
              },
            ]}
          >
            {item.saved ? '★ Saved' : '☆ Save'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// HOME SCREEN
// This screen is inside the nested Home Stack Navigator.
function HomeScreen({ navigation }) {
  const {
    posts,
    theme,
    currentUser,
    toggleLike,
    toggleSave,
  } = useBloom();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Lifestyle',
    'Technology',
    'Photography',
    'Travel',
  ];

  const filteredPosts = posts.filter(post => {
    const categoryMatch =
      selectedCategory === 'All' ||
      post.category === selectedCategory;

    const searchMatch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.username.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <ScrollView
      style={[
        styles.screen,
        { backgroundColor: theme.cream },
      ]}
      contentContainerStyle={{ paddingBottom: 24 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.homeHeader}>
        <View>
          <Text style={[styles.greeting, { color: theme.muted }]}>
            Welcome back,
          </Text>

          <Text style={[styles.homeTitle, { color: theme.dark }]}>
            {currentUser} ✨
          </Text>
        </View>

        <Text style={styles.headerIcon}>✿</Text>
      </View>

      <Text style={[styles.sectionSubtitle, { color: theme.muted }]}>
        Discover stories and share your thoughts.
      </Text>

      <TextInput
        style={[
          styles.searchInput,
          {
            backgroundColor: theme.white,
            borderColor: theme.border,
            color: theme.dark,
          },
        ]}
        placeholder="Search posts or people..."
        placeholderTextColor={theme.muted}
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
      >
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            onPress={() => setSelectedCategory(category)}
            style={[
              styles.categoryButton,
              {
                backgroundColor:
                  selectedCategory === category
                    ? theme.coral
                    : theme.white,
                borderColor: theme.border,
              },
            ]}
          >
            <Text
              style={{
                color:
                  selectedCategory === category
                    ? '#FFFFFF'
                    : theme.dark,
                fontWeight: '600',
              }}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.dark }]}>
          Community Feed
        </Text>

        <Text style={[styles.postCount, { color: theme.muted }]}>
          {filteredPosts.length} posts
        </Text>
      </View>

      {filteredPosts.length === 0 ? (
        <Text style={[styles.emptyText, { color: theme.muted }]}>
          No posts found.
        </Text>
      ) : (
        filteredPosts.map(item => (
          <PostCard
            key={item.id}
            item={item}
            theme={theme}
            onLike={() => toggleLike(item.id)}
            onSave={() => toggleSave(item.id)}
            onOpen={() =>
              navigation.navigate('PostDetails', {
                post: item,
              })
            }
          />
        ))
      )}
    </ScrollView>
  );
}

// POST DETAILS SCREEN
function PostDetailsScreen({ route }) {
  const { theme } = useBloom();
  const post = route.params?.post;

  if (!post) {
    return (
      <View
        style={[
          styles.screen,
          { backgroundColor: theme.cream },
        ]}
      >
        <Text style={{ color: theme.dark }}>
          Post not found.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[
        styles.screen,
        { backgroundColor: theme.cream },
      ]}
    >
      <View
        style={[
          styles.detailsCard,
          {
            backgroundColor: theme.white,
            borderColor: theme.border,
          },
        ]}
      >
        <View style={styles.postHeader}>
          <Avatar
            name={post.username}
            backgroundColor={theme.peach}
          />

          <View style={styles.userDetails}>
            <Text style={[styles.username, { color: theme.dark }]}>
              {post.username}
            </Text>

            <Text style={[styles.postTime, { color: theme.muted }]}>
              {post.time}
            </Text>
          </View>

          <Text style={styles.categoryTag}>
            {post.category}
          </Text>
        </View>

        <Text style={[styles.detailsTitle, { color: theme.dark }]}>
          {post.title}
        </Text>

        <Text style={[styles.detailsDescription, { color: theme.muted }]}>
          {post.description}
        </Text>

        <View
          style={[
            styles.detailsDivider,
            { backgroundColor: theme.border },
          ]}
        />

        <Text style={[styles.detailsMeta, { color: theme.muted }]}>
          {post.likes} likes · {post.category}
        </Text>
      </View>
    </ScrollView>
  );
}

// NESTED HOME STACK NAVIGATOR
function HomeStackNavigator() {
  const { theme } = useBloom();

  return (
    <HomeStack.Navigator
      screenOptions={({ navigation }) => ({
        headerStyle: {
          backgroundColor: theme.white,
        },
        headerTintColor: theme.dark,
        headerTitleStyle: {
          fontWeight: '800',
        },
        headerShadowVisible: false,

        // Menu button opens the parent Drawer Navigator.
        headerLeft: () => (
          <MenuButton
            navigation={navigation}
            color={theme.dark}
          />
        ),
      })}
    >
      <HomeStack.Screen
        name="HomeFeed"
        component={HomeScreen}
        options={{
          title: 'Bloom. | Home',
        }}
      />

      <HomeStack.Screen
        name="PostDetails"
        component={PostDetailsScreen}
        options={{
          title: 'Post Details',
        }}
      />
    </HomeStack.Navigator>
  );
}
// CREATE SCREEN
function CreateScreen() {
  const { theme, addPost, currentUser } = useBloom();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Lifestyle');

  const categories = [
    'Lifestyle',
    'Technology',
    'Photography',
    'Travel',
  ];

  function handleCreatePost() {
    if (!title.trim() || !description.trim()) {
      Alert.alert(
        'Missing Details',
        'Please enter both a title and description.'
      );
      return;
    }

    addPost({
      id: Date.now().toString(),
      username: currentUser,
      title: title.trim(),
      description: description.trim(),
      category,
      time: 'Just now',
      likes: 0,
      liked: false,
      saved: false,
    });

    setTitle('');
    setDescription('');
    setCategory('Lifestyle');

    Alert.alert('Success!', 'Your post has been published.');
  }

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.cream }]}
      contentContainerStyle={styles.formContainer}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.pageTitle, { color: theme.dark }]}>
        Create a Post ✨
      </Text>

      <Text style={[styles.sectionSubtitle, { color: theme.muted }]}>
        Share something with the Bloom community.
      </Text>

      <Text style={[styles.fieldLabel, { color: theme.dark }]}>
        Post Title
      </Text>

      <TextInput
        style={[
          styles.formInput,
          {
            backgroundColor: theme.white,
            borderColor: theme.border,
            color: theme.dark,
          },
        ]}
        placeholder="Give your post a title..."
        placeholderTextColor={theme.muted}
        value={title}
        onChangeText={setTitle}
        maxLength={100}
      />

      <Text style={[styles.fieldLabel, { color: theme.dark }]}>
        Description
      </Text>

      <TextInput
        style={[
          styles.formInput,
          styles.descriptionInput,
          {
            backgroundColor: theme.white,
            borderColor: theme.border,
            color: theme.dark,
          },
        ]}
        placeholder="Write something..."
        placeholderTextColor={theme.muted}
        value={description}
        onChangeText={setDescription}
        multiline
        textAlignVertical="top"
        maxLength={500}
      />

      <Text style={[styles.fieldLabel, { color: theme.dark }]}>
        Choose Category
      </Text>

      <View style={styles.categoryOptions}>
        {categories.map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.categoryOption,
              {
                backgroundColor:
                  category === item ? theme.coral : theme.white,
                borderColor: theme.border,
              },
            ]}
          >
            <Text
              style={{
                color: category === item ? '#FFFFFF' : theme.dark,
                fontWeight: '600',
              }}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={handleCreatePost}
        activeOpacity={0.75}
      >
        <Text style={styles.primaryButtonText}>
          Publish Post
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// SAVED SCREEN
function SavedScreen() {
  const { posts, theme, toggleSave, toggleLike } = useBloom();

  const savedPosts = posts.filter(post => post.saved);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.cream }]}
      contentContainerStyle={{ padding: 18, paddingBottom: 30 }}
    >
      <Text style={[styles.pageTitle, { color: theme.dark }]}>
        Saved Posts ☆
      </Text>

      <Text style={[styles.sectionSubtitle, { color: theme.muted }]}>
        Your favourite posts, all in one place.
      </Text>

      {savedPosts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>☆</Text>

          <Text style={[styles.emptyTitle, { color: theme.dark }]}>
            Nothing saved yet
          </Text>

          <Text style={[styles.emptyText, { color: theme.muted }]}>
            Posts you save will appear here.
          </Text>
        </View>
      ) : (
        savedPosts.map(item => (
          <PostCard
            key={item.id}
            item={item}
            theme={theme}
            onLike={() => toggleLike(item.id)}
            onSave={() => toggleSave(item.id)}
            onOpen={() =>
              Alert.alert(item.title, item.description)
            }
          />
        ))
      )}
    </ScrollView>
  );
}

// PROFILE SCREEN
function ProfileScreen() {
  const {
    theme,
    currentUser,
    posts,
    logout,
  } = useBloom();

  const myPosts = posts.filter(
    post => post.username === currentUser
  );

  const totalLikes = myPosts.reduce(
    (total, post) => total + post.likes,
    0
  );

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.cream }]}
      contentContainerStyle={{ padding: 20, paddingBottom: 30 }}
    >
      <View style={styles.profileTop}>
        <Avatar
          name={currentUser}
          size={85}
          backgroundColor={theme.peach}
        />

        <Text style={[styles.profileName, { color: theme.dark }]}>
          {currentUser}
        </Text>

        <Text style={[styles.profileSubtitle, { color: theme.muted }]}>
          Welcome to your Bloom profile 🌷
        </Text>
      </View>

      <View
        style={[
          styles.statsContainer,
          {
            backgroundColor: theme.white,
            borderColor: theme.border,
          },
        ]}
      >
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: theme.dark }]}>
            {myPosts.length}
          </Text>
          <Text style={[styles.statLabel, { color: theme.muted }]}>
            Posts
          </Text>
        </View>

        <View
          style={[
            styles.statDivider,
            { backgroundColor: theme.border },
          ]}
        />

        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: theme.dark }]}>
            {totalLikes}
          </Text>
          <Text style={[styles.statLabel, { color: theme.muted }]}>
            Likes
          </Text>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.dark }]}>
        My Posts
      </Text>

      {myPosts.length === 0 ? (
        <Text style={[styles.emptyText, { color: theme.muted }]}>
          You haven't created any posts yet.
        </Text>
      ) : (
        myPosts.map(post => (
          <View
            key={post.id}
            style={[
              styles.profilePost,
              {
                backgroundColor: theme.white,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={[styles.postTitle, { color: theme.dark }]}>
              {post.title}
            </Text>

            <Text style={[styles.postTime, { color: theme.muted }]}>
              {post.category} · {post.likes} likes
            </Text>
          </View>
        ))
      )}

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() =>
          Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Logout',
                style: 'destructive',
                onPress: logout,
              },
            ]
          )
        }
      >
        <Ionicons name="log-out-outline" size={20} color="#FFFFFF" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// DRAWER SETTINGS SCREEN
function DrawerSettingsScreen({ navigation }) {
  const {
    theme,
    darkMode,
    setDarkMode,
    notifications,
    setNotifications,
  } = useBloom();

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: theme.cream },
      ]}
    >
      <ScreenHeader
        title="Settings"
        navigation={navigation}
        theme={theme}
      />

      <View style={styles.settingsContent}>
        <Text style={[styles.pageTitle, { color: theme.dark }]}>
          Preferences ⚙
        </Text>

        <View
          style={[
            styles.settingCard,
            {
              backgroundColor: theme.white,
              borderColor: theme.border,
            },
          ]}
        >
          <View style={styles.settingTextContainer}>
            <Ionicons
              name="moon-outline"
              size={23}
              color={theme.coral}
            />

            <View style={{ flex: 1 }}>
              <Text style={[styles.settingTitle, { color: theme.dark }]}>
                Dark Mode
              </Text>

              <Text style={[styles.settingDescription, { color: theme.muted }]}>
                Change the app appearance.
              </Text>
            </View>
          </View>

          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#D8CBC5', true: theme.coral }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View
          style={[
            styles.settingCard,
            {
              backgroundColor: theme.white,
              borderColor: theme.border,
            },
          ]}
        >
          <View style={styles.settingTextContainer}>
            <Ionicons
              name="notifications-outline"
              size={23}
              color={theme.coral}
            />

            <View style={{ flex: 1 }}>
              <Text style={[styles.settingTitle, { color: theme.dark }]}>
                Notifications
              </Text>

              <Text style={[styles.settingDescription, { color: theme.muted }]}>
                Turn notifications on or off.
              </Text>
            </View>
          </View>

          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#D8CBC5', true: theme.coral }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>
    </View>
  );
}

// CUSTOM DRAWER CONTENT
function CustomDrawerContent(props) {
  const { theme, currentUser } = useBloom();

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{ flex: 1 }}
      style={{ backgroundColor: theme.white }}
    >
      <View
        style={[
          styles.drawerHeader,
          { borderBottomColor: theme.border },
        ]}
      >
        <Text style={styles.drawerLogo}>✿</Text>

        <Text style={[styles.drawerAppName, { color: theme.dark }]}>
          Bloom.
        </Text>

        <Text style={[styles.drawerWelcome, { color: theme.muted }]}>
          Hello, {currentUser}!
        </Text>
      </View>

      <DrawerItem
        label="Dashboard"
        icon={({ color, size }) => (
          <Ionicons name="home-outline" size={size} color={color} />
        )}
        focused={props.state.index === 0}
        activeTintColor={theme.coral}
        inactiveTintColor={theme.muted}
        activeBackgroundColor={theme.peach}
        onPress={() => props.navigation.jumpTo('Dashboard')}
      />

      <DrawerItem
        label="Settings"
        icon={({ color, size }) => (
          <Ionicons name="settings-outline" size={size} color={color} />
        )}
        focused={props.state.index === 1}
        activeTintColor={theme.coral}
        inactiveTintColor={theme.muted}
        activeBackgroundColor={theme.peach}
        onPress={() => props.navigation.jumpTo('Settings')}
      />

      <View style={{ flex: 1 }} />

      <View
        style={[
          styles.drawerFooter,
          { borderTopColor: theme.border },
        ]}
      >
        <Text style={[styles.drawerFooterText, { color: theme.muted }]}>
          Bloom. · Share your world 🌷
        </Text>
      </View>
    </DrawerContentScrollView>
  );
}
// MAIN NAVIGATOR
function MainNavigator({ navigation, route }) {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const currentUser = route.params?.username || 'User';
  const theme = darkMode ? DARK : LIGHT;

  function toggleLike(id) {
    setPosts(previous =>
      previous.map(post =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked
                ? post.likes - 1
                : post.likes + 1,
            }
          : post
      )
    );
  }

  function toggleSave(id) {
    setPosts(previous =>
      previous.map(post =>
        post.id === id
          ? { ...post, saved: !post.saved }
          : post
      )
    );
  }

  function addPost(newPost) {
    setPosts(previous => [newPost, ...previous]);
  }

  function logout() {
    navigation.replace('Login');
  }

  const contextValue = {
    posts,
    setPosts,
    theme,
    darkMode,
    setDarkMode,
    notifications,
    setNotifications,
    currentUser,
    toggleLike,
    toggleSave,
    addPost,
    logout,
  };

  return (
    <BloomContext.Provider value={contextValue}>
      <StatusBar
        barStyle={darkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.white}
      />

      <Drawer.Navigator
        drawerContent={props => (
          <CustomDrawerContent {...props} />
        )}
        screenOptions={{
          headerShown: false,
          drawerType: 'front',
          swipeEnabled: true,
          drawerStyle: {
            backgroundColor: theme.white,
            width: 285,
          },
          drawerActiveTintColor: theme.coral,
          drawerInactiveTintColor: theme.muted,
          drawerActiveBackgroundColor: theme.peach,
          drawerLabelStyle: {
            fontSize: 15,
            fontWeight: '600',
            marginLeft: -12,
          },
          drawerContentStyle: {
            paddingTop: 8,
          },
        }}
      >
        <Drawer.Screen
          name="Dashboard"
          component={MainTabNavigator}
          options={{
            drawerLabel: 'Dashboard',
          }}
        />

        <Drawer.Screen
          name="Settings"
          component={DrawerSettingsScreen}
          options={{
            drawerLabel: 'Settings',
          }}
        />
      </Drawer.Navigator>
    </BloomContext.Provider>
  );
}

// BOTTOM TAB NAVIGATOR
function MainTabNavigator() {
  const { theme, posts } = useBloom();

  const savedCount = posts.filter(post => post.saved).length;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: theme.coral,
        tabBarInactiveTintColor: theme.muted,

        tabBarLabelPosition: 'below-icon',
        tabBarShowLabel: true,

        tabBarStyle: {
          backgroundColor: theme.white,
          borderTopColor: theme.border,
          height: 65,
          paddingTop: 6,
          paddingBottom: 7,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },

        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Create') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'Saved') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{
          tabBarLabel: 'Home',
          headerShown: false,
        }}
      />

      <Tab.Screen
        name="Create"
        component={CreateTabScreen}
        options={{
          tabBarLabel: 'Create',
        }}
      />

      <Tab.Screen
        name="Saved"
        component={SavedTabScreen}
        options={{
          tabBarLabel: 'Saved',
          tabBarBadge: savedCount > 0 ? savedCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: theme.coral,
            color: '#FFFFFF',
          },
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileTabScreen}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
}

// TAB WRAPPERS
function CreateTabScreen({ navigation }) {
  const { theme } = useBloom();

  return (
    <View style={{ flex: 1, backgroundColor: theme.cream }}>
      <ScreenHeader
        title="Create"
        navigation={navigation}
        theme={theme}
      />
      <CreateScreen />
    </View>
  );
}

function SavedTabScreen({ navigation }) {
  const { theme } = useBloom();

  return (
    <View style={{ flex: 1, backgroundColor: theme.cream }}>
      <ScreenHeader
        title="Saved"
        navigation={navigation}
        theme={theme}
      />
      <SavedScreen />
    </View>
  );
}

function ProfileTabScreen({ navigation }) {
  const { theme } = useBloom();

  return (
    <View style={{ flex: 1, backgroundColor: theme.cream }}>
      <ScreenHeader
        title="Profile"
        navigation={navigation}
        theme={theme}
      />
      <ProfileScreen />
    </View>
  );
}

// ROOT APP
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <RootStack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerShown: false,
            animation: 'fade',
          }}
        >
          <RootStack.Screen
            name="Login"
            component={LoginScreen}
          />

          <RootStack.Screen
            name="Main"
            component={MainNavigator}
          />
        </RootStack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

// STYLES
const styles = StyleSheet.create({
  // LOGIN
  loginContainer: {
    flex: 1,
    backgroundColor: LIGHT.cream,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },

  loginContent: {
    width: '100%',
    alignItems: 'center',
  },

  logo: {
    fontSize: 65,
    color: LIGHT.coral,
    marginBottom: 5,
  },

  appTitle: {
    fontSize: 38,
    fontWeight: '900',
    color: LIGHT.dark,
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 14,
    color: LIGHT.muted,
    marginTop: 8,
    marginBottom: 35,
    textAlign: 'center',
  },

  input: {
    width: '100%',
    height: 54,
    borderWidth: 1,
    borderColor: LIGHT.border,
    borderRadius: 14,
    backgroundColor: LIGHT.white,
    paddingHorizontal: 16,
    marginBottom: 15,
    color: LIGHT.dark,
    fontSize: 15,
  },

  primaryButton: {
    width: '100%',
    backgroundColor: LIGHT.coral,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },

  loginHint: {
    color: LIGHT.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 18,
    lineHeight: 18,
  },

  // GENERAL
  screen: {
    flex: 1,
  },

  screenHeader: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    borderBottomWidth: 1,
  },

  screenHeaderTitle: {
    fontSize: 17,
    fontWeight: '800',
  },

  menuButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pageTitle: {
    fontSize: 25,
    fontWeight: '900',
    marginBottom: 8,
  },

  sectionSubtitle: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 13,
  },

  postCount: {
    fontSize: 12,
  },

  // HOME
  homeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 20,
  },

  greeting: {
    fontSize: 13,
  },

  homeTitle: {
    fontSize: 25,
    fontWeight: '900',
    marginTop: 4,
  },

  headerIcon: {
    fontSize: 35,
    color: LIGHT.coral,
  },

  searchInput: {
    height: 48,
    borderRadius: 13,
    borderWidth: 1,
    marginHorizontal: 18,
    paddingHorizontal: 15,
    fontSize: 14,
  },

  categoryScroll: {
    marginTop: 15,
    paddingLeft: 18,
    maxHeight: 42,
  },

  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 9,
  },

  // AVATAR
  avatar: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // POST CARD
  postCard: {
    marginHorizontal: 18,
    marginBottom: 15,
    borderRadius: 17,
    borderWidth: 1,
    padding: 15,
  },

  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  userDetails: {
    flex: 1,
    marginLeft: 11,
  },

  username: {
    fontSize: 14,
    fontWeight: '800',
  },

  postTime: {
    fontSize: 11,
    marginTop: 3,
  },

  categoryTag: {
    color: LIGHT.coral,
    backgroundColor: LIGHT.peach,
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
  },

  postTitle: {
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 23,
    marginBottom: 7,
  },

  postDescription: {
    fontSize: 13,
    lineHeight: 21,
  },

  readMore: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 9,
  },

  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    marginTop: 15,
    paddingTop: 13,
  },

  actionText: {
    fontSize: 12,
    fontWeight: '700',
  },

  // POST DETAILS
  detailsCard: {
    margin: 18,
    padding: 18,
    borderWidth: 1,
    borderRadius: 18,
  },

  detailsTitle: {
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 31,
    marginTop: 20,
    marginBottom: 12,
  },

  detailsDescription: {
    fontSize: 15,
    lineHeight: 25,
  },

  detailsDivider: {
    height: 1,
    marginVertical: 20,
  },

  detailsMeta: {
    fontSize: 12,
  },

  // CREATE
  formContainer: {
    padding: 20,
    paddingBottom: 35,
  },

  fieldLabel: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 9,
    marginTop: 17,
  },

  formInput: {
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    minHeight: 50,
  },

  descriptionInput: {
    height: 130,
  },

  categoryOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  categoryOption: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 18,
    borderWidth: 1,
  },

  // SAVED
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 65,
  },

  emptyIcon: {
    fontSize: 48,
    color: LIGHT.coral,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 7,
  },

  emptyText: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },

  // PROFILE
  profileTop: {
    alignItems: 'center',
    paddingVertical: 25,
  },

  profileName: {
    fontSize: 23,
    fontWeight: '900',
    marginTop: 13,
  },

  profileSubtitle: {
    fontSize: 13,
    marginTop: 6,
  },

  statsContainer: {
    flexDirection: 'row',
    borderRadius: 15,
    borderWidth: 1,
    paddingVertical: 18,
    marginBottom: 27,
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
  },

  statNumber: {
    fontSize: 22,
    fontWeight: '900',
  },

  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },

  statDivider: {
    width: 1,
  },

  profilePost: {
    padding: 15,
    borderRadius: 13,
    borderWidth: 1,
    marginTop: 12,
  },

  logoutButton: {
    backgroundColor: LIGHT.coral,
    borderRadius: 13,
    paddingVertical: 14,
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  logoutText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  // SETTINGS
  settingsContent: {
    padding: 20,
  },

  settingCard: {
    borderRadius: 15,
    borderWidth: 1,
    padding: 16,
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  settingTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    flex: 1,
    marginRight: 8,
  },

  settingTitle: {
    fontSize: 14,
    fontWeight: '800',
  },

  settingDescription: {
    fontSize: 11,
    marginTop: 4,
  },

  // DRAWER
  drawerHeader: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 23,
    borderBottomWidth: 1,
    marginBottom: 12,
  },

  drawerLogo: {
    fontSize: 37,
    color: LIGHT.coral,
  },

  drawerAppName: {
    fontSize: 25,
    fontWeight: '900',
    marginTop: 4,
  },

  drawerWelcome: {
    fontSize: 12,
    marginTop: 5,
  },

  drawerFooter: {
    padding: 18,
    borderTopWidth: 1,
  },

  drawerFooterText: {
    fontSize: 11,
    textAlign: 'center',
  },
});