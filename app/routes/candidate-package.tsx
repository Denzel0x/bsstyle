
import { useEffect, useState } from "react";

export default function CandidatePackage() {
  const [downloadUrl, setDownloadUrl] = useState("/downloads/mac.zip");

  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();

    if (userAgent.includes("windows")) {
      setDownloadUrl("/downloads/windows.zip");
    } else {
      setDownloadUrl("/downloads/mac.zip");
    }
  }, []);

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
      background: "#f5f7fb",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      color: "#172033",
      boxSizing: "border-box" as const,
    },
    container: {
      width: "100%",
      maxWidth: "620px",
      background: "#ffffff",
      border: "1px solid #e8ebf1",
      borderRadius: "18px",
      padding: "48px 40px",
      boxShadow: "0 12px 40px rgba(20, 35, 65, 0.07)",
      boxSizing: "border-box" as const,
    },
    logo: {
      fontSize: "22px",
      fontWeight: 750,
      letterSpacing: "-0.8px",
      color: "#172033",
      marginBottom: "36px",
    },
    label: {
      display: "inline-block",
      padding: "7px 11px",
      borderRadius: "6px",
      background: "#edf3ff",
      color: "#315fc5",
      fontSize: "11px",
      fontWeight: 700,
      letterSpacing: "1px",
      textTransform: "uppercase" as const,
      marginBottom: "18px",
    },
    heading: {
      fontSize: "30px",
      lineHeight: 1.25,
      letterSpacing: "-1px",
      fontWeight: 700,
      margin: "0 0 14px",
      color: "#172033",
    },
    description: {
      fontSize: "15px",
      lineHeight: 1.7,
      color: "#687386",
      margin: "0 0 30px",
    },
    downloadCard: {
      border: "1px solid #e8ebf1",
      borderRadius: "12px",
      padding: "22px",
      background: "#fbfcfe",
    },
    downloadTitle: {
      fontSize: "16px",
      fontWeight: 650,
      color: "#172033",
      margin: "0 0 7px",
    },
    downloadDescription: {
      fontSize: "13px",
      lineHeight: 1.6,
      color: "#778195",
      margin: "0 0 18px",
    },
    button: {
      display: "inline-block",
      width: "100%",
      boxSizing: "border-box" as const,
      padding: "13px 18px",
      borderRadius: "8px",
      background: "#2457d6",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 650,
      textAlign: "center" as const,
      textDecoration: "none",
      transition: "background 0.2s ease",
    },
    footer: {
      borderTop: "1px solid #edf0f4",
      marginTop: "32px",
      paddingTop: "20px",
      fontSize: "12px",
      lineHeight: 1.6,
      color: "#929bad",
      textAlign: "center" as const,
    },
  };

  return (
    <main style={styles.page}>
      <section style={styles.container}>
        <div style={styles.logo}>INVORIOUS</div>

        <div style={styles.label}>Confidential Materials</div>

        <h1 style={styles.heading}>
          Candidate Resource Package
        </h1>

        <p style={styles.description}>
          Thank you for your interest in opportunities with Invorious.
          Please use the download link below to access the confidential
          candidate materials and project information.
        </p>

        <div style={styles.downloadCard}>
          <h2 style={styles.downloadTitle}>
            Your Candidate Package
          </h2>

          <p style={styles.downloadDescription}>
            Includes the confidential platform overview, available
            engineering roles, responsibilities, and compensation
            information.
          </p>

          <a href={downloadUrl} download style={styles.button}>
            Download Package
          </a>
        </div>

        <div style={styles.footer}>
          © {new Date().getFullYear()} Invorious Software Agency.
          <br />
          Confidential materials intended for the recipient only.
        </div>
      </section>
    </main>
  );
}
