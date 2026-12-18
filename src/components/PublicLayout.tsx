import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SmoothScroll from "./SmoothScroll";
import ScrollReveal from "./ScrollReveal";
import AnnouncementBanner, { BANNER_ROW_HEIGHT_PX } from "./AnnouncementBanner";

export default function PublicLayout() {
  const [bannerCount, setBannerCount] = useState(1);
  const { pathname } = useLocation();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ "--banner-h": `${bannerCount * BANNER_ROW_HEIGHT_PX}px` } as React.CSSProperties}
    >
      <SmoothScroll />
      <ScrollReveal />
      <AnnouncementBanner onVisibleCountChange={setBannerCount} />
      <Navbar />
      <div style={{ height: "var(--banner-h)" }} />
      <main className="flex-1">
        <div key={pathname} className="page-in">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
