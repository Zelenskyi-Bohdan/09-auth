'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuthStore } from "@/lib/store/authStore";
import { updateMe } from "@/lib/api/clientApi";
import css from './EditProfilePage.module.css';

function EditProfilePage() {
    const router = useRouter();

    const setUser = useAuthStore((state) => state.setUser);
    const user = useAuthStore((state) => state.user);

    const [username, setUsername] = useState(user?.username ?? "");

    const handleClick = () => {
        router.back();
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!user) return;

        try {
            const newUsername = await updateMe({
                email: user.email,
                username
            });
            setUser(newUsername);
            router.push('/profile');
        } catch {
            console.error('Failed to update profile');
        }
    }

    return (
        <main className={css.mainContent}>
            <div className={css.profileCard}>
                <h1 className={css.formTitle}>Edit Profile</h1>

                <Image src={user?.avatar ?? ""}
                alt="User Avatar"
                width={120}
                height={120}
                className={css.avatar}
                />

                <form onSubmit={handleSubmit} className={css.profileInfo}>
                    <div className={css.usernameWrapper}>
                        <label htmlFor="username">Username:</label>
                        <input
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            id="username"
                            type="text"
                            className={css.input}
                        />
                    </div>

                    <p>Email: {user?.email}</p>

                <div className={css.actions}>
                    <button type="submit" className={css.saveButton}>
                    Save
                    </button>
                    <button onClick={handleClick} type="button" className={css.cancelButton}>
                    Cancel
                    </button>
                </div>
                </form>
            </div>
        </main>
    );
}

export default EditProfilePage;