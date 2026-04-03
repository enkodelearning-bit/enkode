import type { GetStaticPaths, GetStaticProps } from "next";
import FreeSessionDetailPage from "../../../components/FreeSessionDetailPage";
import type { FreeSessionProgram } from "../../../lib/programs";

type DynamicFreeSessionPageProps = {
  session: FreeSessionProgram;
};

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<DynamicFreeSessionPageProps> = async ({ params }) => {
  const programSlug = typeof params?.programSlug === "string" ? params.programSlug : "";
  const { getFreeSessionBySlug } = await import("../../../lib/programs");
  const session = await getFreeSessionBySlug(programSlug);

  if (!session) {
    return {
      notFound: true,
    };
  }

  const legacyPath = `/courses/free/${programSlug}`;

  if (session.detailPath && session.detailPath !== legacyPath) {
    return {
      redirect: {
        destination: session.detailPath,
        permanent: false,
      },
    };
  }

  return {
    props: {
      session,
    },
    revalidate: 60,
  };
};

export default function DynamicFreeSessionPage({ session }: DynamicFreeSessionPageProps) {
  return <FreeSessionDetailPage session={session} />;
}
