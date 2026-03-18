import FreeSessionDetailPage from "../../../components/FreeSessionDetailPage";

export async function getStaticProps() {
  const { getFreeSessionBySlug } = await import("../../../lib/programs");
  const session = await getFreeSessionBySlug("mysql");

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

export default function MySQLDiscovery({ session }) {
  return <FreeSessionDetailPage session={session} />;
}
