import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Ionicons } from "@expo/vector-icons";

// Screens
import HomeScreen from "./src/screens/HomeScreen";
import SearchScreen from "./src/screens/SearchScreen";
import FavoriteScreen from "./src/screens/FavoriteScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import DetailScreen from "./src/screens/DetailScreen";
import EditProfileScreen from "./src/screens/EditProfileScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 🔥 Bottom Tabs
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          // HOME
          if (route.name === "Home") {
            iconName = focused
              ? "home"
              : "home-outline";
          }

          // SEARCH
          else if (route.name === "Search") {
            iconName = focused
              ? "search"
              : "search-outline";
          }

          // FAVORITE
          else if (route.name === "Favorite") {
            iconName = focused
              ? "heart"
              : "heart-outline";
          }

          // PROFILE
          else if (route.name === "Profile") {
            iconName = focused
              ? "person"
              : "person-outline";
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },

        // 🔥 STYLE TAB
        tabBarActiveTintColor: "#4f46e5",
        tabBarInactiveTintColor: "gray",

        tabBarStyle: {
          height: 65,
          borderTopWidth: 0,
          elevation: 10,

          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 5,

          paddingBottom: 5,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Search"
        component={SearchScreen}
      />

      <Tab.Screen
        name="Favorite"
        component={FavoriteScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}

//  STACK NAVIGATION
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        {/* MAIN TAB */}
        <Stack.Screen
          name="Main"
          component={MainTabs}
          options={{ headerShown: false }}
        />

        {/* DETAIL */}
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{
            title: "Detail Destinasi",
            headerTintColor: "#4f46e5",
          }}
        />

        {/* EDIT PROFILE */}
        <Stack.Screen
          name="EditProfile"
          component={EditProfileScreen}
          options={{
            title: "Edit Profile",
            headerTintColor: "#4f46e5",
          }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}