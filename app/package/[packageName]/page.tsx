import { notFound, redirect } from "next/navigation";

import { featuredPackages } from "@/app/constants/featuredPackages";
import { popularPackages } from "@/app/constants/packages";

type Props = {
  params: Promise<{
    packageName: string;
  }>;
};

export default async function PackageEntryPage({ params }: Props) {
  const { packageName } = await params;
  const featured = featuredPackages.find(
    (item) => item.packageSlug === packageName,
  );

  if (featured) {
    redirect(`/packages/${featured.citySlug}/${featured.packageSlug}`);
  }

  const popular = popularPackages.find((item) => item.slug === packageName);
  if (popular) {
    redirect(`/packages/${popular.slug}`);
  }

  notFound();
}
