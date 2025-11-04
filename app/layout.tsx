import "./globals.css";
import type { Metadata } from "next";

const title = "Etsy T-Shirt Profit Matrix";
const description =
  "Actionable research on profitable Etsy t-shirt micro-niches, launch playbooks, and traffic strategies designed for $0 upfront spend and a path to $3K revenue.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
    url: "https://agentic-f0881fcb.vercel.app",
    images: [
      {
        url: "https://dummyimage.com/1200x630/0f172a/6ea8fe.png&text=Etsy+T-Shirt+Profit+Matrix",
        width: 1200,
        height: 630,
        alt: "Etsy T-Shirt Profit Matrix"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
