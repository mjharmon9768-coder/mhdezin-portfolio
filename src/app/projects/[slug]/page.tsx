import { redirect } from "next/navigation";

export function generateStaticParams() {
  return [
    { slug: "indycar-visual-renders" },
    { slug: "monument-signage" },
    { slug: "branded-wayfinding-system" },
    { slug: "selected-works" },
    { slug: "motion-design-animation" },
  ];
}

export default async function ProjectRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await params;
  redirect("/#projects");
}
