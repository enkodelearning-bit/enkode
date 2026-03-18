import FreeSessionDetailPage from "../../../components/FreeSessionDetailPage";

export async function getStaticProps() {
  const { getFreeSessionBySlug } = await import("../../../lib/programs");
  const session = await getFreeSessionBySlug("blender");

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

export default function BlenderDiscovery({ session }) {
  return <FreeSessionDetailPage session={session} />;
}
