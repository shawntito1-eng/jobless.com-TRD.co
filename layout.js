import "./globals.css";

export const metadata = {
  title: "JOBLESS.COM – Jobs in Uganda",
  description: "Find hourly, daily and permanent jobs around Uganda. No CV needed for small jobs."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
