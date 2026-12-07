import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { BeVietnamPro_400Regular } from '@expo-google-fonts/be-vietnam-pro/400Regular';
import { BeVietnamPro_500Medium } from '@expo-google-fonts/be-vietnam-pro/500Medium';
import { BeVietnamPro_600SemiBold } from '@expo-google-fonts/be-vietnam-pro/600SemiBold';
import { BeVietnamPro_700Bold } from '@expo-google-fonts/be-vietnam-pro/700Bold';
import { BeVietnamPro_800ExtraBold } from '@expo-google-fonts/be-vietnam-pro/800ExtraBold';
import { StyleSheet, View } from 'react-native';
import SplashScreen from './src/screens/SplashScreen';
import DiscoverScreen from './src/screens/DiscoverScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import ExploreMapScreen from './src/screens/ExploreMapScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import VerificationScreen from './src/screens/VerificationScreen';
import ResetPasswordScreen from './src/screens/ResetPasswordScreen';
import HomeScreen from './src/screens/HomeScreen';
import EditProfileScreen from './src/screens/EditProfileScreen';
import EventDetailScreen from './src/screens/EventDetailScreen';
import MapScreen from './src/screens/MapScreen';
import {
  DrawerScreen,
  EmptyEventsScreen,
  EventsScreen,
  FilterScreen,
  InviteFriendsScreen,
  NotificationsEmptyScreen,
  NotificationsScreen,
  ProfileScreen,
  SearchScreen,
  SettingsScreen,
  ShareScreen,
} from './src/screens/SecondaryScreens';
import { events } from './src/data/events';
import { colors } from './src/theme/tokens';

const fontAssets = {
  BeVietnamPro_400Regular,
  BeVietnamPro_500Medium,
  BeVietnamPro_600SemiBold,
  BeVietnamPro_700Bold,
  BeVietnamPro_800ExtraBold,
};

export default function App() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const [page, setPage] = useState(0);
  const [showSplash, setShowSplash] = useState(true);
  const [drawer, setDrawer] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('English');
  const [selectedEvent, setSelectedEvent] = useState(events[0]);
  const [detailReturnPage, setDetailReturnPage] = useState(7);
  const [filterReturnPage, setFilterReturnPage] = useState(12);
  const [profile, setProfile] = useState({
    name: 'Ashraf Sayem',
    email: 'ashraf@email.com',
    location: 'New York',
    about: 'Enjoy discovering new music, good food and great local events. Always looking for the next memorable evening.',
  });

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1300);
    return () => clearTimeout(timer);
  }, []);

  const goToEvent = (event = events[0], returnPage = 7) => {
    setSelectedEvent(event);
    setDetailReturnPage(returnPage);
    setPage(8);
  };
  const openFilter = (returnPage = 12) => {
    setFilterReturnPage(returnPage);
    setPage(13);
  };

  if (fontError) {
    throw fontError;
  }
  if (!fontsLoaded) {
    return <><StatusBar style="dark" /><SplashScreen /></>;
  }
  if (showSplash) {
    return <><StatusBar style="dark" /><SplashScreen /></>;
  }

  return (
    <View style={styles.app}>
      <StatusBar style={darkMode && page === 22 ? 'light' : 'dark'} />
      {page === 0 && (
        <DiscoverScreen
          onNext={() => setPage(1)}
          onSkip={() => setPage(3)}
          onDetail={event => goToEvent(event, 0)}
          onSearch={() => setPage(10)}
          onFilter={() => openFilter(0)}
          onNotifications={() => setPage(19)}
        />
      )}
      {page === 1 && <CalendarScreen onBack={() => setPage(0)} onNext={() => setPage(2)} onDetail={() => goToEvent(events[0], 1)} />}
      {page === 2 && <ExploreMapScreen onNext={() => setPage(3)} onSkip={() => setPage(3)} onDetail={event => goToEvent(event, 2)} onSearch={() => setPage(10)} />}
      {page === 3 && <LoginScreen onSignUp={() => setPage(4)} onForgot={() => setPage(6)} onSignIn={() => setPage(7)} />}
      {page === 4 && (
        <SignUpScreen
          onSignIn={() => setPage(3)}
          onCreateAccount={account => {
            setProfile(current => ({
              ...current,
              name: account.name || current.name,
              email: account.email || current.email,
            }));
            setPage(7);
          }}
        />
      )}
      {page === 5 && <VerificationScreen onBack={() => setPage(4)} onContinue={() => setPage(3)} />}
      {page === 6 && <ResetPasswordScreen onBack={() => setPage(3)} />}
      {page === 7 && (drawer
        ? <DrawerScreen
            onClose={() => setDrawer(false)}
            onNavigate={() => { setDrawer(false); setPage(14); }}
            onNotifications={() => { setDrawer(false); setPage(19); }}
            onSettings={() => { setDrawer(false); setPage(22); }}
          />
        : <HomeScreen
            onMenu={() => setDrawer(true)}
            onDetail={goToEvent}
            onNotifications={() => setPage(19)}
            onSearch={() => setPage(10)}
            onMap={() => setPage(9)}
            onFilter={() => openFilter(7)}
            onEvents={() => setPage(12)}
            onProfile={() => setPage(14)}
            onCalendar={() => setPage(23)}
            onSaved={() => setPage(12)}
            onInvite={() => setPage(20)}
          />
      )}
      {page === 8 && (
        <EventDetailScreen
          event={selectedEvent}
          onBack={() => setPage(detailReturnPage)}
          onInvite={() => setPage(20)}
          onShare={() => setPage(21)}
        />
      )}
      {page === 9 && <MapScreen onBack={() => setPage(7)} onEvent={event => goToEvent(event, 9)} onSearch={() => setPage(10)} onFilter={() => openFilter(9)} />}
      {page === 10 && <SearchScreen onBack={() => setPage(9)} onResult={event => goToEvent(event, 10)} />}
      {page === 11 && <EmptyEventsScreen onBack={() => setPage(10)} onExplore={() => setPage(12)} />}
      {page === 12 && <EventsScreen onBack={() => setPage(7)} onFilter={() => openFilter(12)} />}
      {page === 13 && <FilterScreen onClose={() => setPage(filterReturnPage)} />}
      {page === 14 && <ProfileScreen own profile={profile} onBack={() => setPage(7)} onEdit={() => setPage(24)} />}
      {page === 24 && (
        <EditProfileScreen
          profile={profile}
          onCancel={() => setPage(14)}
          onSave={updatedProfile => {
            setProfile(updatedProfile);
            setPage(14);
          }}
        />
      )}
      {(page === 15 || page === 16 || page === 17) && <ProfileScreen onBack={() => setPage(7)} />}
      {page === 18 && <NotificationsEmptyScreen onBack={() => setPage(7)} />}
      {page === 19 && <NotificationsScreen onBack={() => setPage(7)} onInvite={() => setPage(20)} />}
      {page === 20 && <InviteFriendsScreen onClose={() => setPage(8)} onInvite={() => setPage(21)} />}
      {page === 21 && <ShareScreen onClose={() => setPage(8)} />}
      {page === 22 && (
        <SettingsScreen
          onBack={() => setPage(7)}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          language={language}
          setLanguage={setLanguage}
        />
      )}
      {page === 23 && <CalendarScreen onBack={() => setPage(7)} onNext={() => setPage(7)} onDetail={() => goToEvent(events[0], 23)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: colors.background },
});
