
import { BiBook } from "react-icons/bi";
import { Link } from "react-router-dom";
import Download from "../components/Download";

export default function Navbar() {
  const isElectron =
    typeof window !== "undefined" && window.electronAPI?.isElectron === true;

  return (
    <div className=" top-0 left-0 w-full z-50">
      <div
        className="flex items-center justify-between px-10 py-5 
                      bg-[#070A12] backdrop-blur-md 
                       border-white/10"
      >
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center font-bold">
            <BiBook className="text-2xl text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">កម្មវិធីសិក្សាជំនាន់ថ្មី</h1>
        </Link>

        {isElectron ? (
          <div className="space-x-6 text-white/70">
            <Link to="/" className="hover:text-white">
              ទំព័រដើម
            </Link>

            <Link to="/language" className="hover:text-white">
              ភាសា
            </Link>
            <Link to="/contact" className="hover:text-white">
              ទំនាក់ទំនង
            </Link>
          </div>
        ): (
          <div>
            <Download />
          </div>
        )}

      </div>
    </div>
  );
}
