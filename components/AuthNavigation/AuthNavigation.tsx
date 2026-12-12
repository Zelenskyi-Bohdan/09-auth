'use client'

import Link from "next/link"
import { useAuthStore } from '../../lib/store/authStore';
import { useRouter } from "next/navigation";
import css from './AuthNavigation.module.css';
import { logout } from "@/lib/api/clientApi";

function AuthNavigation() {
    const user = useAuthStore((state) => state.user);
    const clearAuth = useAuthStore((state) => state.clearAuth);
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await logout();
            clearAuth();
            router.push('/sign-in');
        } catch {
            console.error('Logout failed:');
        }
    }

    return user ? (<>
      <li>
        <span>{user.username || user.email}</span>
      </li>
      <li>
        <Link className={css.navigationLink} href="/profile">
          Profile
        </Link>
      </li>
      <li>
        <button className={css.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      </li>
    </>
  ) : (
    <>
      <li>
        <Link className={css.navigationLink} href="/sign-in">
          Login
        </Link>
      </li>
      <li>
        <Link className={css.navigationLink} href="/sign-up">
          Sign up
        </Link>
      </li>
        </>
    );
}

export default AuthNavigation;

