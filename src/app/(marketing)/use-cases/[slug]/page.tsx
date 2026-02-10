import { Metadata } from "next";
import { notFound } from "next/navigation";
import { useCases } from "@/data/use-cases";
import { UseCaseDetailContent } from "./UseCaseDetailContent";

interface UseCasePageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return useCases.map((useCase) => ({
    slug: useCase.slug,
  }));
}

export async function generateMetadata({
  params,
}: UseCasePageProps): Promise<Metadata> {
  const useCase = useCases.find((uc) => uc.slug === params.slug);

  if (!useCase) {
    return {
      title: "Not Found",
    };
  }

  return {
    title: `${useCase.title} - AI Voice Agents`,
    description: useCase.description,
  };
}

export default function UseCasePage({ params }: UseCasePageProps) {
  const useCase = useCases.find((uc) => uc.slug === params.slug);

  if (!useCase) {
    notFound();
  }

  return <UseCaseDetailContent useCase={useCase} />;
}
