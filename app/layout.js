import "./globals.css";

export const metadata = {
  title: "Cloud Demo",
  description: "Simple Next.js clone-and-host demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
