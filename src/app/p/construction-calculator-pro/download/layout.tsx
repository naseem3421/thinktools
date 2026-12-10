import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Download Hub",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function DownloadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
