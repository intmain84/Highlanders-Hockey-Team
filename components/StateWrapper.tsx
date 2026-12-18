import SmoothScroll from "./SmoothScroll";
import Navbar from "./Navbar";
import Footer from "./Footer";

const StateWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
};

export default StateWrapper;
