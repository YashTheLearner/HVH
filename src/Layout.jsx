import { Outlet } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Header (always visible) */}
      <Navbar />

      {/* Page Content */}
      <main className="grow">
        <Outlet />
      </main>

      {/* Footer (always visible) */}
      <Footer />

    </div>
  );
}
