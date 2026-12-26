import { Garden } from "@/features/garden/garden";
const title = "Garden preview | Dearbloom";
export const metadata = {
  title,
  openGraph: {
    title,
    siteName: "Dearbloom",
    description: "Explore the Dearbloom garden preview. Let your words bloom.",
  },
};
export default function GardenPage() {
  return <Garden />;
}
