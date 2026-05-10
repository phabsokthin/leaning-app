import { useMemo } from "react";
import {  FaDownload } from "react-icons/fa";

type OS = "mac" | "windows" | "linux" | "unknown";

const BASE_URL = "http://localhost:3000";
function Download() {
  const os = useMemo<OS>(() => {
    const ua = navigator.userAgent.toLowerCase();

    if (ua.includes("win")) return "windows";
    if (ua.includes("linux")) return "linux";
    if (ua.includes("mac")) return "mac";

    return "unknown";
  }, []);

  const releases: Record<Exclude<OS, "unknown">, string> = {
    mac: `https://github.com/phabsokthin/leaning-app/releases/download/v1.0.0/Learning-App-1.0.0-arm64.dmg`,
    windows: `https://github.com/phabsokthin/leaning-app/releases/download/v1.0.0/Learning-App.Setup.1.0.0.exe`,
    linux: `${BASE_URL}/release/Learning-App-1.0.0.AppImage`,
  };

  const handleDownload = (type: Exclude<OS, "unknown">) => {
    const url = releases[type];
    if (!url) return;
    window.location.href = url;

  };

  return (
    <div className="flex flex-col items-center gap-4 text-white ">
      {/* <h2 className="text-xl font-bold">Download for {os.toUpperCase()}</h2> */}
      {/* <a href="../../public/release/Learning-App-1.0.0-arm64.dmg">Download</a> */}
      {/* Auto detected OS */}
      {os !== "unknown" && (
        <button
          onClick={() => handleDownload(os)}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex gap-2 items-center"
        >
          Download for {os} <FaDownload className="ml-1 text-sm" />
        </button>
      )}

      {/* Manual buttons */}
      {/* <div className="flex gap-3 mt-4">
        <button
          onClick={() => handleDownload("mac")}
          className="px-4 py-2 border rounded"
        >
          Mac
        </button>

        <button
          onClick={() => handleDownload("windows")}
          className="px-4 py-2 border rounded"
        >
          Windows
        </button>

        <button
          onClick={() => handleDownload("linux")}
          className="px-4 py-2 border rounded"
        >
          Linux
        </button>
      </div> */}
    </div>
  );
}

export default Download;
