import FreeSessionDetailPage from "../../../components/FreeSessionDetailPage";

export async function getStaticProps() {
  const { getFreeSessionBySlug } = await import("../../../lib/programs");
  const session = await getFreeSessionBySlug("python");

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
}

export default function PythonDiscovery({ session }) {
  return <FreeSessionDetailPage session={session} />;
}
