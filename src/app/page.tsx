"use client";

import Image from "next/image";
import styles from "./page.module.css";
import { useReforge } from "@/app/types/reforge-client";

export default function Home() {
  const reforge = useReforge();

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/launch-logo.svg"
          alt="Reforge Launch Logo"
          width={180}
          height={38}
          priority
        />
        <div
          style={{
            maxWidth: 400,
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", flexDirection: "row", gap: "1rem" }}>
            <div>sample.boolean.flag:</div>
            <div>{JSON.stringify(reforge.sampleBooleanFlag, null, 2)}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "row", gap: "1rem" }}>
            <div>sample.json.config:</div>
            <div>{JSON.stringify(reforge.sampleJsonConfig, null, 2)}</div>
          </div>
        </div>
      </main>
      <footer className={styles.footer}>
        <a
          href="https://docs.reforge.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Documentation
        </a>
        <a
          href="https://app.launch.reforge.com/users/sign_up"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Sign Up
        </a>
      </footer>
    </div>
  );
}
