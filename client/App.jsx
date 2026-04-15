import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { useUser } from '@clerk/react';

// استيراد الصفحات (تأكد من صحة المسارات في مشروعك)
import Layout from './src/pages/Layout';
import Feed from './src/pages/Feed';
import Messages from './src/pages/Messages';
import Connections from './src/pages/Connections';
import Search from './src/pages/Search';
import Profile from './src/pages/Profile';
import Login from './src/pages/Login';
import Settings from './src/pages/Settings';
import CreatePost from './src/pages/CreatePost';
import PostDetails from './src/pages/PostDetails';
import NotificationsPage from './src/pages/NotificationsPage';
import Chat from './src/pages/Chat';
import { Toaster } from 'react-hot-toast';

const App = () => {
  const { isSignedIn, isLoaded } = useUser();

  // 1. حالة التحميل: تمنع الشاشة البيضاء حتى يستجيب Clerk
  if (!isLoaded) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#0b0f3b]">
        <div className="w-10 h-10 border-4 border-t-purple-500 border-gray-700 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <Routes>
        {/* إذا لم يسجل المستخدم دخوله، سيتم حصر توجيهه إلى صفحة Login فقط */}
        {!isSignedIn ? (
          <>
            <Route path="/login" element={<Login />} />
            {/* أي رابط آخر سيحوله تلقائياً للـ Login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        ) : (
          /* إذا سجل الدخول، تفتح له جميع صفحات الـ Layout */
          <Route path="/" element={<Layout />}>
            <Route index element={<Feed />} />
            <Route path="messages" element={<Messages />} />
            <Route path="messages/:userId" element={<Chat />} />
            <Route path="connections" element={<Connections />} />
            <Route path="search" element={<Search />} />
            <Route path="profile" element={<Profile />} />
            <Route path="profile/:profileId" element={<Profile />} />
            <Route path="create-post" element={<CreatePost />} />
            <Route path="settings" element={<Settings />} />
            <Route path="post/:postId" element={<PostDetails />} />
            <Route path="notifications" element={<NotificationsPage />} />
            
            {/* في حال حاول الدخول لرابط "login" وهو مسجل دخول، نحوله للرئيسية */}
            <Route path="login" element={<Navigate to="/" replace />} />
            {/* أي رابط خطأ يحوله للرئيسية */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        )}
      </Routes>
    </>
  );
};

export default App;