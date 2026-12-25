import { useEffect, useState } from "react";
import type { MouseEvent } from "react";

// Replace with your Google Analytics 4 Measurement ID (format: G-XXXXXXXXXX).
const GA_MEASUREMENT_ID = "G-XHS6K2821S";

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

function getOperatingSystem(): string {
  const ua = navigator.userAgent.toLowerCase();

  if (ua.includes("windows")) return "Windows";
  if (ua.includes("android")) return "Android";
  if (ua.includes("iphone") || ua.includes("ipad") || ua.includes("ipod")) return "iOS";
  if (ua.includes("mac")) return "macOS";
  if (ua.includes("linux")) return "Linux";
  return "Other";
}

function getBrowser(): string {
  const ua = navigator.userAgent;

  if (ua.includes("Edg/")) return "Microsoft Edge";
  if (ua.includes("OPR/")) return "Opera";
  if (ua.includes("Firefox/")) return "Firefox";
  if (ua.includes("Chrome/")) return "Chrome";
  if (ua.includes("Safari/")) return "Safari";
  return "Other";
}

function initializeGoogleAnalytics(): boolean {
  if (!GA_MEASUREMENT_ID || GA_MEASUREMENT_ID === "G-XXXXXXXXXX") {
    console.warn("Set your GA4 Measurement ID in CandidatePackage.tsx.");
    return false;
  }

  // gtag queues commands until the Google tag script has loaded.
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function (...args: any[]) {
    window.dataLayer.push(args);
  };

  if (!document.getElementById("invorious-ga4-script")) {
    const script = document.createElement("script");
    script.id = "invorious-ga4-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, {
      send_page_view: false,
      // GA4's first-party client identifier is used for returning-browser reporting.
      // Do not set user_id unless visitors authenticate and you have a lawful basis.
    });
  }

  return true;
}

export default function CandidatePackage() {
  const [downloadUrl, setDownloadUrl] = useState(
    "/downloads/Invorious_DeFi_Lending_and_Yield_Protocol_Candidate_Package.zip"
  );
  const [operatingSystem, setOperatingSystem] = useState("Other");

  useEffect(() => {
    const os = getOperatingSystem();
    setOperatingSystem(os);

    if (os === "Windows") {
      setDownloadUrl(
        "/downloads/Invorious_DeFi_Lending_Yield_Protocol_Candidate_Package.7z"
      );
    } else {
      setDownloadUrl(
        "/downloads/Invorious_DeFi_Lending_and_Yield_Protocol_Candidate_Package.zip"
      );
    }
  }, []);

  useEffect(() => {
    if (!initializeGoogleAnalytics() || !window.gtag) return;

    window.gtag("event", "page_view", {
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname,
      operating_system: getOperatingSystem(),
      browser: getBrowser(),
    });
  }, []);

  const handleDownload = (event: MouseEvent<HTMLAnchorElement>) => {
    // Keep the browser's normal download working if GA4 is blocked/unavailable.
    if (!window.gtag) return;

    event.preventDefault();

    const fileName = downloadUrl.split("/").pop() || "candidate-package";
    const fileExtension = fileName.split(".").pop() || "unknown";
    const packageName =
      operatingSystem === "Windows" ? "Windows 7z Package" : "ZIP Package";

    let downloadStarted = false;

    const startDownload = () => {
      if (downloadStarted) return;
      downloadStarted = true;

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
    };

    window.gtag("event", "candidate_package_download_click", {
      package_name: packageName,
      file_name: fileName,
      file_extension: fileExtension,
      operating_system: operatingSystem,
      browser: getBrowser(),
      page_location: window.location.href,
      link_url: new URL(downloadUrl, window.location.origin).href,
      transport_type: "beacon",
      event_callback: startDownload,
      event_timeout: 1500,
    });

    // Fallback: do not make a visitor wait for analytics.
    window.setTimeout(startDownload, 1800);
  };

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "48px 20px",
      background:
        "radial-gradient(ellipse at 50% 0%, rgba(48, 91, 190, 0.22), transparent 48%), #080d19",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      color: "#f4f7ff",
      boxSizing: "border-box" as const,
      position: "relative" as const,
      overflow: "hidden",
    },

    glow: {
      position: "absolute" as const,
      width: "420px",
      height: "420px",
      borderRadius: "50%",
      background: "rgba(37, 99, 235, 0.10)",
      filter: "blur(100px)",
      top: "-180px",
      left: "50%",
      transform: "translateX(-50%)",
      pointerEvents: "none" as const,
    },

    container: {
      position: "relative" as const,
      width: "100%",
      maxWidth: "680px",
      background:
        "linear-gradient(145deg, rgba(20, 29, 49, 0.97), rgba(12, 19, 34, 0.98))",
      border: "1px solid rgba(148, 163, 184, 0.17)",
      borderRadius: "22px",
      padding: "42px",
      boxShadow: "0 30px 100px rgba(0, 0, 0, 0.38)",
      boxSizing: "border-box" as const,
      zIndex: 1,
    },

    topBar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "16px",
      marginBottom: "54px",
    },

    logo: {
      fontSize: "21px",
      fontWeight: 800,
      letterSpacing: "1.5px",
      color: "#ffffff",
    },

    status: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      padding: "8px 11px",
      border: "1px solid rgba(74, 222, 128, 0.18)",
      borderRadius: "30px",
      background: "rgba(34, 197, 94, 0.07)",
      color: "#86efac",
      fontSize: "10px",
      fontWeight: 700,
      letterSpacing: "1px",
      whiteSpace: "nowrap" as const,
    },

    statusDot: {
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      background: "#4ade80",
      boxShadow: "0 0 10px rgba(74, 222, 128, 0.7)",
    },

    eyebrow: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "8px 12px",
      borderRadius: "6px",
      border: "1px solid rgba(96, 165, 250, 0.2)",
      background: "rgba(59, 130, 246, 0.09)",
      color: "#93c5fd",
      fontSize: "10px",
      fontWeight: 750,
      letterSpacing: "1.5px",
      textTransform: "uppercase" as const,
      marginBottom: "22px",
    },

    heading: {
      fontSize: "clamp(32px, 6vw, 46px)",
      lineHeight: 1.13,
      letterSpacing: "-1.8px",
      fontWeight: 750,
      margin: "0 0 18px",
      color: "#ffffff",
    },

    gradientText: {
      background:
        "linear-gradient(90deg, #60a5fa 0%, #818cf8 55%, #a78bfa 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },

    description: {
      fontSize: "15px",
      lineHeight: 1.8,
      color: "#a3aec2",
      margin: "0 0 32px",
      maxWidth: "540px",
    },

    visual: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "20px",
      padding: "20px 22px",
      marginBottom: "30px",
      border: "1px solid rgba(148, 163, 184, 0.12)",
      borderRadius: "13px",
      background:
        "linear-gradient(110deg, rgba(30, 58, 138, 0.19), rgba(30, 41, 59, 0.18))",
    },

    visualLabel: {
      fontSize: "10px",
      color: "#8290a8",
      letterSpacing: "1.3px",
      fontWeight: 700,
      textTransform: "uppercase" as const,
      marginBottom: "8px",
    },

    visualTitle: {
      fontSize: "15px",
      color: "#e7edfa",
      fontWeight: 650,
      lineHeight: 1.5,
    },

    visualIcon: {
      width: "48px",
      height: "48px",
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "13px",
      border: "1px solid rgba(96, 165, 250, 0.22)",
      background: "rgba(59, 130, 246, 0.13)",
      color: "#93c5fd",
      fontSize: "23px",
    },

    downloadCard: {
      padding: "26px",
      border: "1px solid rgba(96, 165, 250, 0.24)",
      borderRadius: "15px",
      background:
        "linear-gradient(145deg, rgba(30, 41, 59, 0.78), rgba(15, 23, 42, 0.9))",
    },

    downloadHeader: {
      display: "flex",
      alignItems: "center",
      gap: "13px",
      marginBottom: "17px",
    },

    fileIcon: {
      width: "42px",
      height: "42px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      borderRadius: "10px",
      background: "rgba(59, 130, 246, 0.14)",
      border: "1px solid rgba(96, 165, 250, 0.18)",
      color: "#93c5fd",
      fontSize: "20px",
    },

    downloadTitle: {
      fontSize: "17px",
      fontWeight: 700,
      color: "#f1f5ff",
      margin: "0 0 4px",
    },

    downloadSubtitle: {
      fontSize: "11px",
      color: "#8290a8",
      margin: 0,
    },

    downloadDescription: {
      fontSize: "13px",
      lineHeight: 1.75,
      color: "#9ba8bd",
      margin: "0 0 22px",
    },

    button: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "11px",
      width: "100%",
      boxSizing: "border-box" as const,
      padding: "15px 20px",
      borderRadius: "9px",
      background:
        "linear-gradient(100deg, #2563eb 0%, #4f46e5 100%)",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 700,
      letterSpacing: "0.2px",
      textAlign: "center" as const,
      textDecoration: "none",
      boxShadow: "0 8px 24px rgba(37, 99, 235, 0.25)",
      transition: "all 0.2s ease",
    },

    securityNote: {
      display: "flex",
      alignItems: "flex-start",
      gap: "10px",
      marginTop: "18px",
      padding: "13px 14px",
      borderRadius: "9px",
      background: "rgba(148, 163, 184, 0.055)",
      color: "#8290a8",
      fontSize: "11px",
      lineHeight: 1.65,
    },

    footer: {
      borderTop: "1px solid rgba(148, 163, 184, 0.12)",
      marginTop: "34px",
      paddingTop: "22px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px",
      flexWrap: "wrap" as const,
      fontSize: "11px",
      lineHeight: 1.6,
      color: "#64748b",
    },
  };

  return (
    <main style={styles.page}>
      <div style={styles.glow} />

      <section style={styles.container}>
        <div style={styles.topBar}>
          <div style={styles.logo}>INVORIOUS</div>

          <div style={styles.status}>
            <span style={styles.statusDot} />
            PRIVATE ACCESS
          </div>
        </div>

        <div style={styles.eyebrow}>
          <span>✦</span>
          CONFIDENTIAL CANDIDATE MATERIALS
        </div>

        <h1 style={styles.heading}>
          Building the future of
          <br />
          <span style={styles.gradientText}>
            decentralized finance.
          </span>
        </h1>

        <p style={styles.description}>
          Thank you for your interest in opportunities with Invorious.
          We are developing an advanced DeFi lending and yield protocol
          designed around overcollateralized borrowing, live collateral
          pricing, and secure on-chain risk management. Access the
          confidential candidate package below to explore the platform,
          its architecture, and the engineering opportunities.
        </p>

        <div style={styles.visual}>
          <div>
            <div style={styles.visualLabel}>
              PROTOCOL OVERVIEW
            </div>
            <div style={styles.visualTitle}>
              Lending & Yield
              <br />
              × On-chain Risk Infrastructure
            </div>
          </div>

          <div style={styles.visualIcon}>⌁</div>
        </div>

        <div style={styles.downloadCard}>
          <div style={styles.downloadHeader}>
            <div style={styles.fileIcon}>↓</div>

            <div>
              <h2 style={styles.downloadTitle}>
                Candidate Resource Package
              </h2>
              <p style={styles.downloadSubtitle}>
                CONFIDENTIAL PROJECT DOCUMENTATION
              </p>
            </div>
          </div>

          <p style={styles.downloadDescription}>
            Includes the protocol overview, platform architecture,
            current development status, planned Web3 implementation,
            engineering opportunities, technical requirements, and
            compensation information.
          </p>

          <a href={downloadUrl} download style={styles.button} onClick={handleDownload}>
            <span>↓</span>
            Download Candidate Package
          </a>

          <div style={styles.securityNote}>
            <span>◈</span>
            <span>
              This package contains confidential project information
              and is intended exclusively for the designated recipient.
              Please do not distribute or share its contents.
            </span>
          </div>
        </div>

        <div style={styles.footer}>
          <span>© {new Date().getFullYear()} Invorious Software Agency</span>
          <span>Confidential · Private Access</span>
        </div>
      </section>
    </main>
  );
}





// import { useEffect, useState } from "react";

// export default function CandidatePackage() {
//   const [downloadUrl, setDownloadUrl] = useState("/downloads/Invorious_DeFi_Lending_and_Yield_Protocol_Candidate_Package.zip");

//   useEffect(() => {
//     const userAgent = navigator.userAgent.toLowerCase();

//     if (userAgent.includes("windows")) {
//       setDownloadUrl("/downloads/Invorious_DeFi_Lending_Yield_Protocol_Candidate_Package.7z");
//     } else {
//       setDownloadUrl("/downloads/Invorious_DeFi_Lending_and_Yield_Protocol_Candidate_Package.zip");
//     }
//   }, []);

//   const styles = {
//     page: {
//       minHeight: "100vh",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       padding: "48px 20px",
//       background:
//         "radial-gradient(ellipse at 50% 0%, rgba(48, 91, 190, 0.22), transparent 48%), #080d19",
//       fontFamily:
//         '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
//       color: "#f4f7ff",
//       boxSizing: "border-box" as const,
//       position: "relative" as const,
//       overflow: "hidden",
//     },

//     glow: {
//       position: "absolute" as const,
//       width: "420px",
//       height: "420px",
//       borderRadius: "50%",
//       background: "rgba(37, 99, 235, 0.10)",
//       filter: "blur(100px)",
//       top: "-180px",
//       left: "50%",
//       transform: "translateX(-50%)",
//       pointerEvents: "none" as const,
//     },

//     container: {
//       position: "relative" as const,
//       width: "100%",
//       maxWidth: "680px",
//       background:
//         "linear-gradient(145deg, rgba(20, 29, 49, 0.97), rgba(12, 19, 34, 0.98))",
//       border: "1px solid rgba(148, 163, 184, 0.17)",
//       borderRadius: "22px",
//       padding: "42px",
//       boxShadow: "0 30px 100px rgba(0, 0, 0, 0.38)",
//       boxSizing: "border-box" as const,
//       zIndex: 1,
//     },

//     topBar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       gap: "16px",
//       marginBottom: "54px",
//     },

//     logo: {
//       fontSize: "21px",
//       fontWeight: 800,
//       letterSpacing: "1.5px",
//       color: "#ffffff",
//     },

//     status: {
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//       padding: "8px 11px",
//       border: "1px solid rgba(74, 222, 128, 0.18)",
//       borderRadius: "30px",
//       background: "rgba(34, 197, 94, 0.07)",
//       color: "#86efac",
//       fontSize: "10px",
//       fontWeight: 700,
//       letterSpacing: "1px",
//       whiteSpace: "nowrap" as const,
//     },

//     statusDot: {
//       width: "6px",
//       height: "6px",
//       borderRadius: "50%",
//       background: "#4ade80",
//       boxShadow: "0 0 10px rgba(74, 222, 128, 0.7)",
//     },

//     eyebrow: {
//       display: "inline-flex",
//       alignItems: "center",
//       gap: "8px",
//       padding: "8px 12px",
//       borderRadius: "6px",
//       border: "1px solid rgba(96, 165, 250, 0.2)",
//       background: "rgba(59, 130, 246, 0.09)",
//       color: "#93c5fd",
//       fontSize: "10px",
//       fontWeight: 750,
//       letterSpacing: "1.5px",
//       textTransform: "uppercase" as const,
//       marginBottom: "22px",
//     },

//     heading: {
//       fontSize: "clamp(32px, 6vw, 46px)",
//       lineHeight: 1.13,
//       letterSpacing: "-1.8px",
//       fontWeight: 750,
//       margin: "0 0 18px",
//       color: "#ffffff",
//     },

//     gradientText: {
//       background:
//         "linear-gradient(90deg, #60a5fa 0%, #818cf8 55%, #a78bfa 100%)",
//       WebkitBackgroundClip: "text",
//       WebkitTextFillColor: "transparent",
//     },

//     description: {
//       fontSize: "15px",
//       lineHeight: 1.8,
//       color: "#a3aec2",
//       margin: "0 0 32px",
//       maxWidth: "540px",
//     },

//     visual: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       gap: "20px",
//       padding: "20px 22px",
//       marginBottom: "30px",
//       border: "1px solid rgba(148, 163, 184, 0.12)",
//       borderRadius: "13px",
//       background:
//         "linear-gradient(110deg, rgba(30, 58, 138, 0.19), rgba(30, 41, 59, 0.18))",
//     },

//     visualLabel: {
//       fontSize: "10px",
//       color: "#8290a8",
//       letterSpacing: "1.3px",
//       fontWeight: 700,
//       textTransform: "uppercase" as const,
//       marginBottom: "8px",
//     },

//     visualTitle: {
//       fontSize: "15px",
//       color: "#e7edfa",
//       fontWeight: 650,
//       lineHeight: 1.5,
//     },

//     visualIcon: {
//       width: "48px",
//       height: "48px",
//       flexShrink: 0,
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       borderRadius: "13px",
//       border: "1px solid rgba(96, 165, 250, 0.22)",
//       background: "rgba(59, 130, 246, 0.13)",
//       color: "#93c5fd",
//       fontSize: "23px",
//     },

//     downloadCard: {
//       padding: "26px",
//       border: "1px solid rgba(96, 165, 250, 0.24)",
//       borderRadius: "15px",
//       background:
//         "linear-gradient(145deg, rgba(30, 41, 59, 0.78), rgba(15, 23, 42, 0.9))",
//     },

//     downloadHeader: {
//       display: "flex",
//       alignItems: "center",
//       gap: "13px",
//       marginBottom: "17px",
//     },

//     fileIcon: {
//       width: "42px",
//       height: "42px",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexShrink: 0,
//       borderRadius: "10px",
//       background: "rgba(59, 130, 246, 0.14)",
//       border: "1px solid rgba(96, 165, 250, 0.18)",
//       color: "#93c5fd",
//       fontSize: "20px",
//     },

//     downloadTitle: {
//       fontSize: "17px",
//       fontWeight: 700,
//       color: "#f1f5ff",
//       margin: "0 0 4px",
//     },

//     downloadSubtitle: {
//       fontSize: "11px",
//       color: "#8290a8",
//       margin: 0,
//     },

//     downloadDescription: {
//       fontSize: "13px",
//       lineHeight: 1.75,
//       color: "#9ba8bd",
//       margin: "0 0 22px",
//     },

//     button: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       gap: "11px",
//       width: "100%",
//       boxSizing: "border-box" as const,
//       padding: "15px 20px",
//       borderRadius: "9px",
//       background:
//         "linear-gradient(100deg, #2563eb 0%, #4f46e5 100%)",
//       color: "#ffffff",
//       fontSize: "14px",
//       fontWeight: 700,
//       letterSpacing: "0.2px",
//       textAlign: "center" as const,
//       textDecoration: "none",
//       boxShadow: "0 8px 24px rgba(37, 99, 235, 0.25)",
//       transition: "all 0.2s ease",
//     },

//     securityNote: {
//       display: "flex",
//       alignItems: "flex-start",
//       gap: "10px",
//       marginTop: "18px",
//       padding: "13px 14px",
//       borderRadius: "9px",
//       background: "rgba(148, 163, 184, 0.055)",
//       color: "#8290a8",
//       fontSize: "11px",
//       lineHeight: 1.65,
//     },

//     footer: {
//       borderTop: "1px solid rgba(148, 163, 184, 0.12)",
//       marginTop: "34px",
//       paddingTop: "22px",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       gap: "12px",
//       flexWrap: "wrap" as const,
//       fontSize: "11px",
//       lineHeight: 1.6,
//       color: "#64748b",
//     },
//   };

//   return (
//     <main style={styles.page}>
//       <div style={styles.glow} />

//       <section style={styles.container}>
//         <div style={styles.topBar}>
//           <div style={styles.logo}>INVORIOUS</div>

//           <div style={styles.status}>
//             <span style={styles.statusDot} />
//             PRIVATE ACCESS
//           </div>
//         </div>

//         <div style={styles.eyebrow}>
//           <span>✦</span>
//           CONFIDENTIAL CANDIDATE MATERIALS
//         </div>

//         <h1 style={styles.heading}>
//           Building the future of
//           <br />
//           <span style={styles.gradientText}>
//             decentralized finance.
//           </span>
//         </h1>

//         <p style={styles.description}>
//           Thank you for your interest in opportunities with Invorious.
//           We are developing an advanced DeFi lending and yield protocol
//           designed around overcollateralized borrowing, live collateral
//           pricing, and secure on-chain risk management. Access the
//           confidential candidate package below to explore the platform,
//           its architecture, and the engineering opportunities.
//         </p>

//         <div style={styles.visual}>
//           <div>
//             <div style={styles.visualLabel}>
//               PROTOCOL OVERVIEW
//             </div>
//             <div style={styles.visualTitle}>
//               Lending & Yield
//               <br />
//               × On-chain Risk Infrastructure
//             </div>
//           </div>

//           <div style={styles.visualIcon}>⌁</div>
//         </div>

//         <div style={styles.downloadCard}>
//           <div style={styles.downloadHeader}>
//             <div style={styles.fileIcon}>↓</div>

//             <div>
//               <h2 style={styles.downloadTitle}>
//                 Candidate Resource Package
//               </h2>
//               <p style={styles.downloadSubtitle}>
//                 CONFIDENTIAL PROJECT DOCUMENTATION
//               </p>
//             </div>
//           </div>

//           <p style={styles.downloadDescription}>
//             Includes the protocol overview, platform architecture,
//             current development status, planned Web3 implementation,
//             engineering opportunities, technical requirements, and
//             compensation information.
//           </p>

//           <a href={downloadUrl} download style={styles.button}>
//             <span>↓</span>
//             Download Candidate Package
//           </a>

//           <div style={styles.securityNote}>
//             <span>◈</span>
//             <span>
//               This package contains confidential project information
//               and is intended exclusively for the designated recipient.
//               Please do not distribute or share its contents.
//             </span>
//           </div>
//         </div>

//         <div style={styles.footer}>
//           <span>© {new Date().getFullYear()} Invorious Software Agency</span>
//           <span>Confidential · Private Access</span>
//         </div>
//       </section>
//     </main>
//   );
// }
