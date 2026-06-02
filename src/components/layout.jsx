import { getSystemInfo } from "zmp-sdk";
import {
  AnimationRoutes,
  App,
  Route,
  SnackbarProvider,
  ZMPRouter,
} from "zmp-ui";
import React, { useEffect } from "react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { initUserAtom, userAtom } from "../Atom/UserAtom";
import { userPhoneAtom } from "../Atom/BookingAtom";

// Pages imported
import HomePage from "../pages/index";
import BookingPage from "../pages/booking";
import ExplorePage from "../pages/explore";
import SchedulePage from "../pages/schedule";
import ProfilePage from "../pages/profile";
import SurveyPage from "../pages/survey";
import CategoryPage from "../pages/category";
import BookingFormPage from "../pages/booking_form";
import AllBlogPage from "../pages/allblog";
import ArticleDetailPage from "../pages/ArticleDetail";

// Components imported
import Header from "./headers/header";
import BottomNavigation from "./navigations/BottomNavigation";

const AppContent = () => {
  const [, initUser] = useAtom(initUserAtom);
  const user = useAtomValue(userAtom);
  const setPhone = useSetAtom(userPhoneAtom);

  // 👈 Khởi tạo user 1 lần khi app load
  useEffect(() => {
    initUser();
  }, []);

  // 👈 Sync phone vào BookingAtom khi có user
  useEffect(() => {
    if (user?.phone) {
      setPhone(user.phone);
    }
  }, [user?.phone]);

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex-1 overflow-y-auto pb-16">
        <AnimationRoutes>
          <Route path="/" element={<HomePage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/survey" element={<SurveyPage />} />
          <Route path="/category/:categoryType" element={<CategoryPage />} />
          <Route path="/booking-form" element={<BookingFormPage />} />
          <Route path="/blog/all" element={<AllBlogPage />} />
          <Route path="/blog/article" element={<ArticleDetailPage />} />
        </AnimationRoutes>
      </div>
      <BottomNavigation />
    </div>
  );
};

const Layout = () => {
  return (
    <App theme={getSystemInfo().zaloTheme}>
      <SnackbarProvider>
        <ZMPRouter>
          <AppContent />{" "}
          {/* 👈 tách ra để dùng được Jotai hooks bên trong ZMPRouter */}
        </ZMPRouter>
      </SnackbarProvider>
    </App>
  );
};

export default Layout;
