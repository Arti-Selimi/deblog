"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getInitials } from "@/lib/text";
import styles from "./AppShell.module.css";
import { useAuth } from "./AuthContext";
import { BookIcon, LibraryIcon, PenIcon, UserIcon } from "./Icons";

interface AppShellProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
}

export function AppShell({ children, sidebar }: AppShellProps) {
  const pathname = usePathname();
  const { user } = useAuth();

  const isReading = pathname === "/" || pathname.startsWith("/blogs/");
  const isLibrary = pathname === "/library";
  const isWrite = pathname === "/write";
  const isProfile = pathname === "/profile" || pathname.startsWith("/users/");

  const initial = user
    ? getInitials(user.profile?.displayName ?? user.email)
    : null;

  return (
    <div className={`${styles.layout} ${sidebar ? styles.withSidebar : styles.noSidebar}`}>
      <nav className={styles.navigation} aria-label="Main navigation">
        <Link href="/" className={styles.logo} aria-label="deblog home">
          d.
        </Link>

        <div className={styles.navLinks}>
          <Link
            href="/"
            className={`${styles.navButton} ${isReading ? styles.activeNav : ""}`}
            aria-label="Reading"
            title="Reading"
          >
            <BookIcon />
          </Link>

          <Link
            href="/library"
            className={`${styles.navButton} ${isLibrary ? styles.activeNav : ""}`}
            aria-label="Library"
            title="Library"
          >
            <LibraryIcon />
          </Link>

          <Link
            href={user ? "/write" : "/login"}
            className={`${styles.navButton} ${isWrite ? styles.activeNav : ""}`}
            aria-label="Write"
            title="Write"
          >
            <PenIcon />
          </Link>

          <Link
            href={user ? "/profile" : "/login"}
            className={`${styles.navButton} ${isProfile ? styles.activeNav : ""}`}
            aria-label="Profile"
            title="Profile"
          >
            <UserIcon />
          </Link>
        </div>

        <Link
          href={user ? "/profile" : "/login"}
          className={styles.profileButton}
          aria-label={user ? "Your account" : "Sign in"}
          title={user && user.profile ? user.profile.displayName ?? user.email : "Sign in"}
        >
          {initial ?? "→"}
        </Link>
      </nav>

      <main className={styles.content}>{children}</main>

      {sidebar && <aside className={styles.sidebar}>{sidebar}</aside>}
    </div>
  );
}
