import type { Metadata } from "next";
import DemoPortal from "@/components/lanyard/DemoPortal";

export const metadata: Metadata = {
  title: "Demo client portal | Lanyard",
};

export default function LanyardPortalDemo() {
  return <DemoPortal />;
}
