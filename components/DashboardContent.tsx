"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/Button/Button";
import styles from "@/app/dashboard/dashboard.module.scss";
import Image from "next/image";

export default function DashboardContent() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/auth");
  };

  if (!user) {
    return null;
  }

  return (
    <div className={styles.container}>
      <div className={styles.dashboard}>
        <header className={styles.header}>
          <div className={styles.welcomeSection}>
            <div className={styles.userAvatar}>
              <Image
                width={100}
                height={100}
                src={user.picture.large}
                alt={`${user.name.first} ${user.name.last}`}
                className={styles.avatarImage}
              />
            </div>
            <div className={styles.userInfo}>
              <p className={styles.userName}>
                {user.name.title} {user.name.first} {user.name.last}
              </p>
              <h1 className={styles.welcomeTitle}>خوش آمدید</h1>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className={styles.logoutButton}
          >
            خروج
          </Button>
        </header>

        <div className={styles.content}>
          <div className={styles.userCard}>
            <h2 className={styles.cardTitle}>اطلاعات کاربر</h2>
            <div className={styles.userDetails}>
              <div className={styles.detailGroup}>
                <span className={styles.label}>ایمیل:</span>
                <span className={styles.value}>{user.email}</span>
              </div>
              <div className={styles.detailGroup}>
                <span className={styles.label}>شماره همراه:</span>
                <span className={styles.value}>{user.phone}</span>
              </div>

              <div className={styles.detailGroup}>
                <span className={styles.label}>ادرس:</span>
                <span className={styles.value}>
                  {user.location.city}, {user.location.state},{" "}
                  {user.location.country}
                </span>
              </div>
              <div className={styles.detailGroup}>
                <span className={styles.label}>سن:</span>
                <span className={styles.value}>{user.dob.age}</span>
              </div>
            </div>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3 className={styles.statTitle}>کشور</h3>
              <p className={styles.statValue}>{user.nat}</p>
            </div>
            <div className={styles.statCard}>
              <h3 className={styles.statTitle}>نام کاربری</h3>
              <p className={styles.statValue}>{user.login.username}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
