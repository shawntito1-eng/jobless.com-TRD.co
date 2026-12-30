import "./globals.css";

const title = "JOBLESS.COM – Find Local Workers & Services in Uganda";
const description = "Choose whether you want work or need someone to get work done. Hourly, daily and weekly services across Uganda. No CV needed.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_UG", siteName: "JOBLESS.COM" }
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#164B3C" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
