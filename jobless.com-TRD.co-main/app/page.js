// Text that search engines and screen readers can read. It is hidden visually because the real page sits in the frame below.
const hiddenText = {
  position: "absolute", width: 1, height: 1, padding: 0, margin: -1,
  overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: 0
};

export default function HomePage() {
  return (
    <main style={{ width: "100%", minHeight: "100vh", margin: 0 }}>
      <h1 style={hiddenText}>JOBLESS.COM – Jobs in Kampala, Entebbe Road and across Uganda</h1>
      <p style={hiddenText}>Find hourly, daily and permanent jobs around Uganda. No CV needed for small jobs. Employers can post jobs and workers can apply with a short form.</p>
      <iframe
        title="JOBLESS.COM job board"
        src="/legacy/index.html"
        style={{ display: "block", width: "100%", minHeight: "100vh", height: "100vh", border: 0 }}
      />
      <noscript>
        <a href="/legacy/index.html">Open JOBLESS.COM</a>
      </noscript>
    </main>
  );
}
