import "./globals.css";

const title = "JOBLESS.COM – Jobs in Kampala, Entebbe Road and across Uganda";
const description = "Find hourly, daily and permanent jobs around Uganda. No CV needed for small jobs.";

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
