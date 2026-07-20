import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar.jsx";

const Layout = () => {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 font-body">
      <Navbar />
      <main className="pt-20 px-6 max-w-7xl mx-auto pb-16">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
