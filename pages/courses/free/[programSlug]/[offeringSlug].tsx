import type { GetStaticPaths, GetStaticProps } from "next";
import FreeSessionDetailPage from "../../../../components/FreeSessionDetailPage";
import type { FreeSessionProgram } from "../../../../lib/programs";

type FreeOfferingDetailPageProps = {
  session: FreeSessionProgram;
};

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<FreeOfferingDetailPageProps> = async ({ params }) => {
  const programSlug = typeof params?.programSlug === "string" ? params.programSlug : "";
  const offeringSlug = typeof params?.offeringSlug === "string" ? params.offeringSlug : "";
  const { getFreeSessionByOfferingSlug } = await import("../../../../lib/programs");
  const session = await getFreeSessionByOfferingSlug(programSlug, offeringSlug);

  if (!session) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      session,
    },
    revalidate: 60,
  };
};

export default function FreeOfferingDetailPage({ session }: FreeOfferingDetailPageProps) {
  return <FreeSessionDetailPage session={session} />;
}
