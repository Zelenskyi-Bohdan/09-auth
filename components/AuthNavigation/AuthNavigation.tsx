'use client'

import Link from "next/link"
import { useAuthStore } from '../../lib/store/authStore';
import { useRouter } from "next/navigation";
import css from './AuthNavigation.module.css';
import { logout } from "@/lib/api/clientApi";

function AuthNavigation() {
    const user = useAuthStore((state) => state.user);
    const clearUser = useAuthStore((state) => state.clearUser);
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await logout();
            clearUser();
            router.push('/');
        } catch {
            console.error('Logout failed:');
        }
    }

    return user ? (
        <li>
            <p className={css.userEmail}>{user?.email}</p>
            <button className={css.logoutButton} onClick={handleLogout}>Logout</button>
        </li>
  ) : (
        <>
      <li>
	      <Link className={css.navigationLink} href="/sign-in">Login</Link>
      </li>
      <li>
	      <Link className={css.navigationLink} href="/sign-up">Sign up</Link>
	    </li>
    </>
    );
}

export default AuthNavigation;

