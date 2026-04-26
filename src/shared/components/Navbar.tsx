"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiStar } from "react-icons/fi";
import Image from "next/image";

function GitHubStars() {
  const [stars, setStars] = React.useState<number | null>(null);

  React.useEffect(() => {
    const fetchStars = async () => {
      try {
        const res = await fetch(
          "https://api.github.com/repos/peridotvault/peridotcode",
          {
            headers: { Accept: "application/vnd.github.v3+json" },
          },
        );
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setStars(data.stargazers_count);
      } catch {
        // Error handled silently
      }
    };

    fetchStars();
    const interval = setInterval(fetchStars, 60000);
    return () => clearInterval(interval);
  }, []);

  const displayStars = stars !== null ? stars.toLocaleString() : "0";

  return (
    <a
      href="https://github.com/peridotvault/peridotcode"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 px-4 py-2 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group"
    >
      <FiGithub className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
      <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
        GitHub
      </span>
      <span className="flex items-center gap-1 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        <FiStar className="w-3.5 h-3.5" />
        {displayStars}
      </span>
    </a>
  );
}

export default function Navbar() {
  const [pathname, setPathname] = React.useState("");

  React.useEffect(() => {
    setPathname(window.location.pathname);
  }, []);

  const isWorkspace = pathname.startsWith("/workspace");

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between px-6 py-3 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800">
          <a
            href={isWorkspace ? "/workspace" : "/#hero"}
            className="flex items-center"
          >
            <Image
              src="/logo/peridotcode-horizontal_logo.png"
              alt="PeridotCode"
              width={160}
              height={40}
              className="h-8 w-auto"
            />
          </a>

          {!isWorkspace && (
            <div className="hidden md:flex items-center gap-1">
              {["Features", "FAQ"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="px-4 py-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800 font-mono"
                >
                  {item}
                </a>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3">
            {isWorkspace ? (
              <a
                href="/"
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors font-mono"
              >
                Back to Site
              </a>
            ) : (
              <a
                href="/workspace"
                className="px-4 py-2 text-sm font-medium text-white transition-colors font-mono hover:opacity-90"
                style={{ backgroundColor: "var(--brand-1, #349b65)" }}
              >
                Login
              </a>
            )}
            <GitHubStars />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
