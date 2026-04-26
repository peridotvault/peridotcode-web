import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workspace - PeridotCode",
  description:
    "Manage your PeridotCode workspace. Monitor API usage, manage API keys, add credits, and select AI models for game development.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "https://code.peridotvault.com/workspace",
  },
};

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
