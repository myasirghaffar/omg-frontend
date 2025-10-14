import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const PublicLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0A0E17] overflow-x-hidden">
      <Navbar />
      <main className="pt-20">{children}</main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
