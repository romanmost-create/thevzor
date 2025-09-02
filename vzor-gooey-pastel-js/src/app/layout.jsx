import "./globals.css";

export const metadata = {
  title: "VZOR — Creative Collective",
  description: "Pastel landing with a morphing statement using GooeyText.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
