import { Box, Button, Container, Heading, HStack, SimpleGrid, Spinner, Stack, Text } from "@chakra-ui/react";
import { type ChangeEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import AdminHeader from "../../components/admin/AdminHeader";
import AdminShell from "../../components/admin/AdminShell";
import BlogsPanel from "../../components/admin/programs/BlogsPanel";
import CohortsPanel from "../../components/admin/programs/CohortsPanel";
import FreeSessionsPanel from "../../components/admin/programs/FreeSessionsPanel";
import ProgramsTab from "../../components/admin/programs/ProgramsTab";
import SiteHeader from "../../components/SiteHeader";
import { getSupabaseBrowserClient } from "../../lib/supabase-browser";

type AdminSectionKey = "freeSessions" | "cohorts" | "blogs";

type AdminProgramOption = {
  id: string;
  title: string;
  slug: string;
  status: string;
  offeringCount: number;
};

type AdminOfferingRecord = {
  id: string;
  slug: string;
  displayDates: string;
  startDate: string;
  endDate: string;
  meetingPattern: string;
  meetingTime: string;
  timezone: string;
  featured: boolean;
  sortOrder: number;
  visibility: string;
};

type AdminProgramRecord = {
  id: string;
  slug: string;
  title: string;
  pageTitle: string;
  type: "free_session" | "cohort";
  level: string;
  minAge: number | null;
  maxAge: number | null;
  ageRange: string;
  track: string;
  summary: string;
  description: string;
  bullets: string[];
  format: string;
  image: string;
  registerUrl: string;
  learnMoreHref: string;
  enrollHref: string;
  detailPath: string;
  heroBadgeLabel: string;
  backHref: string;
  featured: boolean;
  sortOrder: number;
  status: string;
  offeringCount: number;
  offerings: AdminOfferingRecord[];
};

type ProgramDirectory = {
  freeSessions: AdminProgramRecord[];
  cohorts: AdminProgramRecord[];
};

type AdminBlogRecord = {
  id: string;
  title: string;
  slug: string;
  description: string;
  excerpt: string;
  category: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
  contentMarkdown: string;
  featured: boolean;
  status: string;
};

type DashboardData = {
  email: string;
  counts: {
    freeSessions: number;
    cohorts: number;
    blogs: number;
  };
  programs: {
    freeSessions: AdminProgramOption[];
    cohorts: AdminProgramOption[];
  };
};

const initialFreeForm = {
  mode: "create",
  programId: "",
  title: "",
  slug: "",
  pageTitle: "",
  level: "Beginner",
  minAge: "",
  maxAge: "",
  sessionDates: "",
  offeringSlug: "",
  startDate: "",
  endDate: "",
  meetingTime: "",
  timezone: "America/New_York",
  registerUrl: "",
  image: "",
  description: "",
  bulletsText: "",
  format: "Live, small-group instruction",
  heroBadgeLabel: "Free Discovery Class",
  sortOrder: "0",
  featured: false,
  status: "published",
};

const initialCourseForm = {
  mode: "create",
  programId: "",
  title: "",
  slug: "",
  track: "",
  level: "Beginner",
  minAge: "",
  maxAge: "",
  blurb: "",
  image: "",
  sessionDates: "",
  offeringSlug: "",
  startDate: "",
  endDate: "",
  meetingPattern: "",
  meetingTime: "",
  timezone: "America/New_York",
  learnMoreHref: "",
  sortOrder: "0",
  featured: false,
  status: "published",
};

const initialBlogForm = {
  title: "",
  slug: "",
  description: "",
  excerpt: "",
  category: "Blog",
  image: "",
  seoTitle: "",
  seoDescription: "",
  publishedAt: "",
  contentMarkdown: "",
  featured: false,
  status: "published",
};

const initialFreeProgramEditForm = {
  title: "",
  slug: "",
  pageTitle: "",
  level: "",
  minAge: "",
  maxAge: "",
  registerUrl: "",
  image: "",
  description: "",
  bulletsText: "",
  format: "",
  heroBadgeLabel: "",
  enrollHref: "",
  detailPath: "",
  backHref: "",
  sortOrder: "0",
  featured: false,
  status: "published",
};

const initialCourseProgramEditForm = {
  title: "",
  slug: "",
  track: "",
  level: "",
  minAge: "",
  maxAge: "",
  blurb: "",
  description: "",
  image: "",
  learnMoreHref: "",
  enrollHref: "",
  sortOrder: "0",
  featured: false,
  status: "published",
};

const initialFreeOfferingEditForm = {
  sessionDates: "",
  offeringSlug: "",
  startDate: "",
  endDate: "",
  meetingTime: "",
  timezone: "America/New_York",
  sortOrder: "0",
  featured: false,
  visibility: "public",
};

const initialCourseOfferingEditForm = {
  sessionDates: "",
  offeringSlug: "",
  startDate: "",
  endDate: "",
  meetingPattern: "",
  meetingTime: "",
  timezone: "America/New_York",
  sortOrder: "0",
  featured: false,
  visibility: "public",
};

const initialBlogEditForm = {
  title: "",
  slug: "",
  description: "",
  excerpt: "",
  category: "Blog",
  image: "",
  seoTitle: "",
  seoDescription: "",
  publishedAt: "",
  contentMarkdown: "",
  featured: false,
  status: "published",
};

function createFreeProgramEditForm(program: AdminProgramRecord) {
  return {
    title: program.title,
    slug: program.slug,
    pageTitle: program.pageTitle,
    level: program.level,
    minAge: program.minAge === null ? "" : String(program.minAge),
    maxAge: program.maxAge === null ? "" : String(program.maxAge),
    registerUrl: program.registerUrl,
    image: program.image,
    description: program.description,
    bulletsText: program.bullets.join("\n"),
    format: program.format,
    heroBadgeLabel: program.heroBadgeLabel,
    enrollHref: program.enrollHref,
    detailPath: program.detailPath,
    backHref: program.backHref,
    sortOrder: String(program.sortOrder),
    featured: program.featured,
    status: program.status,
  };
}

function createCourseProgramEditForm(program: AdminProgramRecord) {
  return {
    title: program.title,
    slug: program.slug,
    track: program.track,
    level: program.level,
    minAge: program.minAge === null ? "" : String(program.minAge),
    maxAge: program.maxAge === null ? "" : String(program.maxAge),
    blurb: program.summary,
    description: program.description,
    image: program.image,
    learnMoreHref: program.learnMoreHref,
    enrollHref: program.enrollHref,
    sortOrder: String(program.sortOrder),
    featured: program.featured,
    status: program.status,
  };
}

function createFreeOfferingEditForm(offering: AdminOfferingRecord) {
  return {
  sessionDates: offering.displayDates,
  offeringSlug: offering.slug,
  startDate: offering.startDate,
    endDate: offering.endDate,
    meetingTime: offering.meetingTime,
    timezone: offering.timezone,
    sortOrder: String(offering.sortOrder),
    featured: offering.featured,
    visibility: offering.visibility,
  };
}

function createCourseOfferingEditForm(offering: AdminOfferingRecord) {
  return {
  sessionDates: offering.displayDates,
  offeringSlug: offering.slug,
  startDate: offering.startDate,
    endDate: offering.endDate,
    meetingPattern: offering.meetingPattern,
    meetingTime: offering.meetingTime,
    timezone: offering.timezone,
    sortOrder: String(offering.sortOrder),
    featured: offering.featured,
    visibility: offering.visibility,
  };
}

function createBlogEditForm(post: AdminBlogRecord) {
  return {
    title: post.title,
    slug: post.slug,
    description: post.description,
    excerpt: post.excerpt,
    category: post.category,
    image: post.image,
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
    publishedAt: post.publishedAt,
    contentMarkdown: post.contentMarkdown,
    featured: post.featured,
    status: post.status,
  };
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => reject(new Error("Unable to read the selected file."));
    reader.readAsDataURL(file);
  });
}

function ImageUploadField({
  label,
  value,
  onChange,
  folder,
  accessToken,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  folder: "free-sessions" | "courses" | "blogs";
  accessToken: string | null;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!accessToken) {
      setUploadError("Your admin session expired. Please sign in again.");
      event.target.value = "";
      return;
    }

    setUploading(true);
    setUploadError(null);

    try {
      const dataUrl = await readFileAsDataUrl(file);
      const response = await fetch("/api/admin/uploads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          folder,
          filename: file.name,
          dataUrl,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { error?: string; publicUrl?: string }
        | null;

      if (!response.ok || !payload?.publicUrl) {
        throw new Error(payload?.error || "Unable to upload image.");
      }

      onChange(payload.publicUrl);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "Unable to upload image.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <Stack gap={3}>
      <label className="admin-field">
        <span className="admin-label">{label}</span>
        <input className="admin-input" value={value} onChange={(event) => onChange(event.target.value)} />
      </label>
      <Box className="upload-card">
        <Stack gap={3}>
          <HStack justify="space-between" align="start" wrap="wrap">
            <Box>
              <Text fontWeight={700} color="#0f172a">Upload from your computer</Text>
              <Text mt={1} fontSize="0.9rem" color="gray.600">JPG, PNG, or WEBP. The image URL will fill in automatically.</Text>
            </Box>
            <label className="upload-button">
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFileChange} disabled={uploading || !accessToken} />
              {uploading ? "Uploading..." : "Choose Image"}
            </label>
          </HStack>
          {uploadError ? <Text color="#b91c1c" fontSize="0.9rem">{uploadError}</Text> : null}
          {value ? (
            <Box className="upload-preview">
              <Image src={value} alt="Uploaded preview" width={220} height={140} style={{ width: "100%", height: "140px", objectFit: "cover", display: "block" }} />
            </Box>
          ) : null}
        </Stack>
      </Box>
    </Stack>
  );
}

function OfferingsTable({
  offerings,
  editingOfferingId,
  onEdit,
  onDelete,
}: {
  offerings: AdminOfferingRecord[];
  editingOfferingId: string;
  onEdit: (offering: AdminOfferingRecord) => void;
  onDelete: (offering: AdminOfferingRecord) => void;
}) {
  if (!offerings.length) {
    return (
      <Box className="admin-helper-card">
        <Text fontWeight={700} color="#0f172a">No offerings yet.</Text>
        <Text mt={1} color="gray.600">Use the Add Offering button to start building this program&apos;s schedule.</Text>
      </Box>
    );
  }

  return (
    <Box className="offerings-table-wrap">
      <table className="offerings-table">
        <thead>
          <tr>
            <th>Dates</th>
            <th>Slug</th>
            <th>Time</th>
            <th>Visibility</th>
            <th>Sort</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {offerings.map((offering) => (
            <tr key={offering.id} className={editingOfferingId === offering.id ? "is-editing" : ""}>
              <td>
                <strong>{offering.displayDates || "Date TBD"}</strong>
                <div className="table-subtext">
                  {offering.startDate || offering.endDate
                    ? `${offering.startDate || "?"}${offering.endDate ? ` -> ${offering.endDate}` : ""}`
                    : "No structured dates yet"}
                </div>
              </td>
              <td>
                <strong>{offering.slug || "Not set"}</strong>
              </td>
              <td>
                <strong>
                  {offering.meetingPattern
                    ? `${offering.meetingPattern} - ${offering.meetingTime || "Time TBD"}`
                    : offering.meetingTime || "Time TBD"}
                </strong>
                <div className="table-subtext">{offering.timezone}</div>
              </td>
              <td>
                <span className={`table-badge ${offering.visibility === "hidden" ? "is-hidden" : "is-public"}`}>
                  {offering.visibility}
                </span>
                {offering.featured ? <div className="table-subtext">Featured</div> : null}
              </td>
              <td>{offering.sortOrder}</td>
              <td>
                <HStack gap={2} wrap="wrap">
                  <Button size="sm" variant="outline" onClick={() => onEdit(offering)}>
                    Edit
                  </Button>
                  <Button size="sm" colorScheme="red" variant="outline" onClick={() => onDelete(offering)}>
                    Delete
                  </Button>
                </HStack>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<AdminSectionKey>("freeSessions");
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [programDirectory, setProgramDirectory] = useState<ProgramDirectory | null>(null);
  const [blogs, setBlogs] = useState<AdminBlogRecord[]>([]);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);
  const [freeForm, setFreeForm] = useState(initialFreeForm);
  const [courseForm, setCourseForm] = useState(initialCourseForm);
  const [blogForm, setBlogForm] = useState(initialBlogForm);
  const [freeProgramEditForm, setFreeProgramEditForm] = useState(initialFreeProgramEditForm);
  const [courseProgramEditForm, setCourseProgramEditForm] = useState(initialCourseProgramEditForm);
  const [freeOfferingEditForm, setFreeOfferingEditForm] = useState(initialFreeOfferingEditForm);
  const [courseOfferingEditForm, setCourseOfferingEditForm] = useState(initialCourseOfferingEditForm);
  const [newFreeOfferingForm, setNewFreeOfferingForm] = useState(initialFreeOfferingEditForm);
  const [newCohortOfferingForm, setNewCohortOfferingForm] = useState(initialCourseOfferingEditForm);
  const [blogEditForm, setBlogEditForm] = useState(initialBlogEditForm);
  const [selectedFreeProgramId, setSelectedFreeProgramId] = useState("");
  const [selectedCohortProgramId, setSelectedCohortProgramId] = useState("");
  const [selectedBlogId, setSelectedBlogId] = useState("");
  const [editingFreeOfferingId, setEditingFreeOfferingId] = useState("");
  const [editingCohortOfferingId, setEditingCohortOfferingId] = useState("");
  const [isAddingFreeOffering, setIsAddingFreeOffering] = useState(false);
  const [isAddingCohortOffering, setIsAddingCohortOffering] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<string | null>(null);

  const selectedFreeProgram = useMemo(
    () => programDirectory?.freeSessions.find((program) => program.id === selectedFreeProgramId) ?? null,
    [programDirectory, selectedFreeProgramId],
  );
  const selectedCohortProgram = useMemo(
    () => programDirectory?.cohorts.find((program) => program.id === selectedCohortProgramId) ?? null,
    [programDirectory, selectedCohortProgramId],
  );
  const selectedBlog = useMemo(
    () => blogs.find((post) => post.id === selectedBlogId) ?? null,
    [blogs, selectedBlogId],
  );

  useEffect(() => {
    let isMounted = true;
    const supabase = getSupabaseBrowserClient();

    async function bootstrap() {
      const readApiError = async (response: Response, fallback: string) => {
        const payload = (await response.json().catch(() => null)) as { error?: string; message?: string } | null;
        return payload?.error || payload?.message || fallback;
      };

      try {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;

        if (!token) {
          router.replace("/admin/login");
          return;
        }

        const [dashboardResponse, programsResponse, blogsResponse] = await Promise.all([
          fetch("/api/admin/me", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch("/api/admin/programs", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch("/api/admin/blogs", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        const isAuthFailure = (status: number) => status === 401 || status === 403;

        if (
          isAuthFailure(dashboardResponse.status) ||
          isAuthFailure(programsResponse.status) ||
          isAuthFailure(blogsResponse.status)
        ) {
          await supabase.auth.signOut();
          router.replace("/admin/login?reason=auth");
          return;
        }

        if (!dashboardResponse.ok) {
          throw new Error(await readApiError(dashboardResponse, "Unable to verify admin session."));
        }

        if (!programsResponse.ok) {
          throw new Error(await readApiError(programsResponse, "Unable to load programs from Supabase."));
        }

        if (!blogsResponse.ok) {
          throw new Error(await readApiError(blogsResponse, "Unable to load blog posts from Supabase."));
        }

        const payload = (await dashboardResponse.json()) as DashboardData;
        const programsPayload = (await programsResponse.json()) as ProgramDirectory;
        const blogsPayload = (await blogsResponse.json()) as AdminBlogRecord[];

        if (!isMounted) {
          return;
        }

        setAccessToken(token);
        setDashboard(payload);
        setProgramDirectory(programsPayload);
        setBlogs(blogsPayload);
        setBlogForm((current) => ({
          ...current,
          publishedAt: current.publishedAt || new Date().toISOString().slice(0, 10),
        }));
      } catch (error) {
        if (isMounted) {
          setPageError(error instanceof Error ? error.message : "Unable to load the admin dashboard.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    bootstrap();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.access_token) {
        router.replace("/admin/login");
        return;
      }

      setAccessToken(session.access_token);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  useEffect(() => {
    const freePrograms = programDirectory?.freeSessions ?? [];
    const cohortPrograms = programDirectory?.cohorts ?? [];

    if (freePrograms.length) {
      const hasSelected = freePrograms.some((program) => program.id === selectedFreeProgramId);
      if (!hasSelected) {
        setSelectedFreeProgramId(freePrograms[0].id);
      }
    } else if (selectedFreeProgramId) {
      setSelectedFreeProgramId("");
    }

    if (cohortPrograms.length) {
      const hasSelected = cohortPrograms.some((program) => program.id === selectedCohortProgramId);
      if (!hasSelected) {
        setSelectedCohortProgramId(cohortPrograms[0].id);
      }
    } else if (selectedCohortProgramId) {
      setSelectedCohortProgramId("");
    }
  }, [programDirectory, selectedFreeProgramId, selectedCohortProgramId]);

  useEffect(() => {
    if (blogs.length) {
      const hasSelected = blogs.some((post) => post.id === selectedBlogId);
      if (!hasSelected) {
        setSelectedBlogId(blogs[0].id);
      }
    } else if (selectedBlogId) {
      setSelectedBlogId("");
    }
  }, [blogs, selectedBlogId]);

  useEffect(() => {
    if (selectedFreeProgram) {
      setFreeProgramEditForm(createFreeProgramEditForm(selectedFreeProgram));
      setEditingFreeOfferingId("");
      setFreeOfferingEditForm(initialFreeOfferingEditForm);
      setIsAddingFreeOffering(false);
      setNewFreeOfferingForm(initialFreeOfferingEditForm);
    }
  }, [selectedFreeProgram]);

  useEffect(() => {
    if (selectedCohortProgram) {
      setCourseProgramEditForm(createCourseProgramEditForm(selectedCohortProgram));
      setEditingCohortOfferingId("");
      setCourseOfferingEditForm(initialCourseOfferingEditForm);
      setIsAddingCohortOffering(false);
      setNewCohortOfferingForm(initialCourseOfferingEditForm);
    }
  }, [selectedCohortProgram]);

  useEffect(() => {
    if (selectedBlog) {
      setBlogEditForm(createBlogEditForm(selectedBlog));
    }
  }, [selectedBlog]);

  async function refreshDashboard(token: string) {
    const [dashboardResponse, programsResponse, blogsResponse] = await Promise.all([
      fetch("/api/admin/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      fetch("/api/admin/programs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      fetch("/api/admin/blogs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    ]);

    if (!dashboardResponse.ok || !programsResponse.ok || !blogsResponse.ok) {
      throw new Error("Unable to refresh admin data.");
    }

    const payload = (await dashboardResponse.json()) as DashboardData;
    const programsPayload = (await programsResponse.json()) as ProgramDirectory;
    const blogsPayload = (await blogsResponse.json()) as AdminBlogRecord[];
    setDashboard(payload);
    setProgramDirectory(programsPayload);
    setBlogs(blogsPayload);
  }

  async function adminRequest(method: string, endpoint: string, payload?: Record<string, unknown>) {
    if (!accessToken) {
      router.replace("/admin/login");
      return null;
    }

    const response = await fetch(endpoint, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: payload ? JSON.stringify(payload) : undefined,
    });

    const result = (await response.json().catch(() => null)) as { error?: string; message?: string } | null;

    if (!response.ok) {
      throw new Error(result?.error || "Unable to save this record.");
    }

    await refreshDashboard(accessToken);
    return result;
  }

  async function submitForm(
    section: string,
    endpoint: string,
    payload: Record<string, unknown>,
    onSuccess?: () => void,
  ) {
    setSubmitting(section);
    setFormError(null);
    setFormSuccess(null);

    try {
      const result = await adminRequest("POST", endpoint, payload);
      onSuccess?.();
      setFormSuccess(result?.message || "Saved successfully.");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to save this record.");
    } finally {
      setSubmitting(null);
    }
  }

  async function handleProgramSave(section: "freeSessions" | "cohorts") {
    const selectedProgram = section === "freeSessions" ? selectedFreeProgram : selectedCohortProgram;

    if (!selectedProgram) {
      return;
    }

    const payload = section === "freeSessions" ? freeProgramEditForm : courseProgramEditForm;
    const key = `${section}-program-save`;
    setSubmitting(key);
    setFormError(null);
    setFormSuccess(null);

    try {
      const result = await adminRequest("PATCH", `/api/admin/programs/${selectedProgram.id}`, payload);
      setFormSuccess(result?.message || "Program updated.");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to update program.");
    } finally {
      setSubmitting(null);
    }
  }

  async function handleProgramDelete(section: "freeSessions" | "cohorts") {
    const selectedProgram = section === "freeSessions" ? selectedFreeProgram : selectedCohortProgram;

    if (!selectedProgram) {
      return;
    }

    const confirmed = window.confirm(`Delete ${selectedProgram.title} and all of its offerings? This cannot be undone.`);

    if (!confirmed) {
      return;
    }

    const key = `${section}-program-delete`;
    setSubmitting(key);
    setFormError(null);
    setFormSuccess(null);

    try {
      const result = await adminRequest("DELETE", `/api/admin/programs/${selectedProgram.id}`);
      setFormSuccess(result?.message || "Program deleted.");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to delete program.");
    } finally {
      setSubmitting(null);
    }
  }

  async function handleOfferingSave(section: "freeSessions" | "cohorts") {
    const offeringId = section === "freeSessions" ? editingFreeOfferingId : editingCohortOfferingId;
    const payload = section === "freeSessions" ? freeOfferingEditForm : courseOfferingEditForm;

    if (!offeringId) {
      return;
    }

    const key = `${section}-offering-save`;
    setSubmitting(key);
    setFormError(null);
    setFormSuccess(null);

    try {
      const result = await adminRequest("PATCH", `/api/admin/offerings/${offeringId}`, payload);
      setFormSuccess(result?.message || "Offering updated.");
      if (section === "freeSessions") {
        setEditingFreeOfferingId("");
        setFreeOfferingEditForm(initialFreeOfferingEditForm);
      } else {
        setEditingCohortOfferingId("");
        setCourseOfferingEditForm(initialCourseOfferingEditForm);
      }
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to update offering.");
    } finally {
      setSubmitting(null);
    }
  }

  async function handleOfferingDelete(section: "freeSessions" | "cohorts", offering: AdminOfferingRecord) {
    const confirmed = window.confirm(`Delete the offering "${offering.displayDates || offering.startDate || offering.id}"? This cannot be undone.`);

    if (!confirmed) {
      return;
    }

    const key = `${section}-offering-delete-${offering.id}`;
    setSubmitting(key);
    setFormError(null);
    setFormSuccess(null);

    try {
      const result = await adminRequest("DELETE", `/api/admin/offerings/${offering.id}`);
      setFormSuccess(result?.message || "Offering deleted.");
      if (section === "freeSessions" && editingFreeOfferingId === offering.id) {
        setEditingFreeOfferingId("");
        setFreeOfferingEditForm(initialFreeOfferingEditForm);
      }
      if (section === "cohorts" && editingCohortOfferingId === offering.id) {
        setEditingCohortOfferingId("");
        setCourseOfferingEditForm(initialCourseOfferingEditForm);
      }
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to delete offering.");
    } finally {
      setSubmitting(null);
    }
  }

  async function handleOfferingCreate(section: "freeSessions" | "cohorts") {
    const selectedProgram = section === "freeSessions" ? selectedFreeProgram : selectedCohortProgram;
    const payload = section === "freeSessions" ? newFreeOfferingForm : newCohortOfferingForm;

    if (!selectedProgram) {
      return;
    }

    const key = `${section}-offering-create`;
    const endpoint = section === "freeSessions" ? "/api/admin/free-sessions" : "/api/admin/courses";

    setSubmitting(key);
    setFormError(null);
    setFormSuccess(null);

    try {
      const result = await adminRequest("POST", endpoint, {
        ...payload,
        mode: "existing",
        programId: selectedProgram.id,
      });
      setFormSuccess(result?.message || "Offering added.");

      if (section === "freeSessions") {
        setIsAddingFreeOffering(false);
        setNewFreeOfferingForm(initialFreeOfferingEditForm);
      } else {
        setIsAddingCohortOffering(false);
        setNewCohortOfferingForm(initialCourseOfferingEditForm);
      }
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to add offering.");
    } finally {
      setSubmitting(null);
    }
  }

  async function handleBlogSave() {
    if (!selectedBlog) {
      return;
    }

    setSubmitting("blog-save");
    setFormError(null);
    setFormSuccess(null);

    try {
      const result = await adminRequest("PATCH", `/api/admin/blogs/${selectedBlog.id}`, blogEditForm);
      setFormSuccess(result?.message || "Blog updated.");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to update blog post.");
    } finally {
      setSubmitting(null);
    }
  }

  async function handleBlogDelete() {
    if (!selectedBlog) {
      return;
    }

    const confirmed = window.confirm(`Delete "${selectedBlog.title}"? This cannot be undone.`);

    if (!confirmed) {
      return;
    }

    setSubmitting("blog-delete");
    setFormError(null);
    setFormSuccess(null);

    try {
      const result = await adminRequest("DELETE", `/api/admin/blogs/${selectedBlog.id}`);
      setFormSuccess(result?.message || "Blog deleted.");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to delete blog post.");
    } finally {
      setSubmitting(null);
    }
  }

  async function handleLogout() {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (isLoading) {
    return (
      <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
        <SiteHeader />
        <Container maxW="5xl" py={{ base: 16, md: 24 }} px={{ base: 5, md: 8 }}>
          <Stack align="center" gap={4}>
            <Spinner size="xl" color="#1E4FA3" />
            <Text color="gray.600">Loading admin dashboard...</Text>
          </Stack>
        </Container>
      </Box>
    );
  }

  if (pageError) {
    return (
      <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
        <SiteHeader />
        <Container maxW="5xl" py={{ base: 16, md: 24 }} px={{ base: 5, md: 8 }}>
          <Box className="admin-panel">
            <Heading size="md" color="#991b1b">Admin dashboard unavailable</Heading>
            <Text mt={3} color="gray.600">{pageError}</Text>
          </Box>
        </Container>
      </Box>
    );
  }

  const freeSessionPrograms = dashboard?.programs.freeSessions ?? [];
  const cohortPrograms = dashboard?.programs.cohorts ?? [];
  const sectionTitle =
    activeSection === "freeSessions"
      ? "Add Free Session"
      : activeSection === "cohorts"
        ? "Add Paid Cohort"
        : "Add Blog Post";

  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />
      <AdminHeader email={dashboard?.email || ""} onLogout={handleLogout} />

      <Box py={{ base: 10, md: 14 }}>
        <Container maxW="7xl" px={{ base: 5, md: 8 }}>
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={5} mb={8}>
            <Box className="stat-card">
              <Text className="stat-label">Free Sessions</Text>
              <Text className="stat-value">{dashboard?.counts.freeSessions ?? 0}</Text>
            </Box>
            <Box className="stat-card">
              <Text className="stat-label">Paid Cohorts</Text>
              <Text className="stat-value">{dashboard?.counts.cohorts ?? 0}</Text>
            </Box>
            <Box className="stat-card">
              <Text className="stat-label">Blog Posts</Text>
              <Text className="stat-value">{dashboard?.counts.blogs ?? 0}</Text>
            </Box>
          </SimpleGrid>

          <AdminShell activeTab={activeSection} onTabChange={setActiveSection}>
            <Box px={{ base: 6, md: 8 }} py={{ base: 7, md: 8 }}>
              <ProgramsTab
                activeSection={activeSection}
                sectionTitle={sectionTitle}
                formError={formError}
                formSuccess={formSuccess}
              >
                                {activeSection === "freeSessions" ? (
                  <FreeSessionsPanel
                    freeForm={freeForm}
                    setFreeForm={setFreeForm}
                    submitForm={submitForm}
                    initialFreeForm={initialFreeForm}
                    freeSessionPrograms={freeSessionPrograms}
                    accessToken={accessToken}
                    ImageUploadField={ImageUploadField}
                    submitting={submitting}
                    programDirectoryFreeSessions={programDirectory?.freeSessions ?? []}
                    selectedFreeProgramId={selectedFreeProgramId}
                    setSelectedFreeProgramId={setSelectedFreeProgramId}
                    selectedFreeProgram={selectedFreeProgram}
                    freeProgramEditForm={freeProgramEditForm}
                    setFreeProgramEditForm={setFreeProgramEditForm}
                    handleProgramSave={handleProgramSave}
                    handleProgramDelete={handleProgramDelete}
                    isAddingFreeOffering={isAddingFreeOffering}
                    setIsAddingFreeOffering={setIsAddingFreeOffering}
                    editingFreeOfferingId={editingFreeOfferingId}
                    setEditingFreeOfferingId={setEditingFreeOfferingId}
                    freeOfferingEditForm={freeOfferingEditForm}
                    setFreeOfferingEditForm={setFreeOfferingEditForm}
                    initialFreeOfferingEditForm={initialFreeOfferingEditForm}
                    OfferingsTable={OfferingsTable}
                    createFreeOfferingEditForm={createFreeOfferingEditForm}
                    handleOfferingDelete={handleOfferingDelete}
                    newFreeOfferingForm={newFreeOfferingForm}
                    setNewFreeOfferingForm={setNewFreeOfferingForm}
                    handleOfferingCreate={handleOfferingCreate}
                    handleOfferingSave={handleOfferingSave}
                  />
                ) : null}
                {activeSection === "cohorts" ? (
                  <CohortsPanel
                    courseForm={courseForm}
                    setCourseForm={setCourseForm}
                    submitForm={submitForm}
                    initialCourseForm={initialCourseForm}
                    cohortPrograms={cohortPrograms}
                    accessToken={accessToken}
                    ImageUploadField={ImageUploadField}
                    submitting={submitting}
                    programDirectoryCohorts={programDirectory?.cohorts ?? []}
                    selectedCohortProgramId={selectedCohortProgramId}
                    setSelectedCohortProgramId={setSelectedCohortProgramId}
                    selectedCohortProgram={selectedCohortProgram}
                    courseProgramEditForm={courseProgramEditForm}
                    setCourseProgramEditForm={setCourseProgramEditForm}
                    handleProgramSave={handleProgramSave}
                    handleProgramDelete={handleProgramDelete}
                    isAddingCohortOffering={isAddingCohortOffering}
                    setIsAddingCohortOffering={setIsAddingCohortOffering}
                    editingCohortOfferingId={editingCohortOfferingId}
                    setEditingCohortOfferingId={setEditingCohortOfferingId}
                    courseOfferingEditForm={courseOfferingEditForm}
                    setCourseOfferingEditForm={setCourseOfferingEditForm}
                    initialCourseOfferingEditForm={initialCourseOfferingEditForm}
                    OfferingsTable={OfferingsTable}
                    createCourseOfferingEditForm={createCourseOfferingEditForm}
                    handleOfferingDelete={handleOfferingDelete}
                    newCohortOfferingForm={newCohortOfferingForm}
                    setNewCohortOfferingForm={setNewCohortOfferingForm}
                    handleOfferingCreate={handleOfferingCreate}
                    handleOfferingSave={handleOfferingSave}
                  />
                ) : null}
              </ProgramsTab>

                            {activeSection === "blogs" ? (
                <BlogsPanel
                  blogForm={blogForm}
                  setBlogForm={setBlogForm}
                  submitForm={submitForm}
                  initialBlogForm={initialBlogForm}
                  ImageUploadField={ImageUploadField}
                  accessToken={accessToken}
                  submitting={submitting}
                  blogs={blogs}
                  selectedBlogId={selectedBlogId}
                  setSelectedBlogId={setSelectedBlogId}
                  selectedBlog={selectedBlog}
                  blogEditForm={blogEditForm}
                  setBlogEditForm={setBlogEditForm}
                  handleBlogSave={handleBlogSave}
                  handleBlogDelete={handleBlogDelete}
                />
              ) : null}
            </Box>
          </AdminShell>
        </Container>
      </Box>

      <style jsx global>{`
        .stat-card {
          background: white;
          border: 1px solid rgba(15, 23, 42, 0.08);
          border-radius: 22px;
          padding: 18px 20px;
          box-shadow: 0 16px 28px rgba(15, 23, 42, 0.06);
        }

        .stat-label {
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #64748b;
        }

        .stat-value {
          margin-top: 10px;
          font-family: "Sora", sans-serif;
          font-size: 1.8rem;
          font-weight: 800;
          color: #0f172a;
        }

        .admin-shell {
          background: linear-gradient(180deg, #ffffff 0%, #f9fbff 100%);
          border: 1px solid rgba(15, 23, 42, 0.1);
          border-radius: 30px;
          overflow: hidden;
          box-shadow: 0 22px 40px rgba(15, 23, 42, 0.07);
        }

        .admin-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          padding: 20px;
          border-bottom: 1px solid rgba(15, 23, 42, 0.1);
          background: linear-gradient(180deg, #f8fbff 0%, #f4f8ff 100%);
        }

        .admin-tab {
          border: 1px solid rgba(15, 23, 42, 0.14);
          background: white;
          color: #0f172a;
          border-radius: 999px;
          padding: 10px 16px;
          font: inherit;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .admin-tab.is-active {
          background: #16335b;
          color: white;
          border-color: #16335b;
          box-shadow: 0 8px 18px rgba(22, 51, 91, 0.22);
        }

        .admin-shell form {
          border: 1px solid rgba(15, 23, 42, 0.1);
          border-radius: 24px;
          padding: 22px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(247, 251, 255, 0.98) 100%);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95);
        }

        .admin-helper-card {
          border: 1px solid rgba(15, 23, 42, 0.1);
          border-radius: 18px;
          padding: 14px 16px;
          background: rgba(241, 246, 255, 0.78);
        }

        .manage-shell-card {
          border: 1px solid rgba(15, 23, 42, 0.12);
          border-radius: 26px;
          padding: 22px;
          background: linear-gradient(180deg, rgba(248, 252, 255, 0.95) 0%, rgba(255, 255, 255, 1) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.94),
            0 14px 26px rgba(15, 23, 42, 0.05);
        }

        .manage-card {
          border: 1px solid rgba(15, 23, 42, 0.1);
          border-left: 4px solid rgba(30, 79, 163, 0.6);
          border-radius: 20px;
          padding: 20px;
          background: white;
          box-shadow: 0 14px 26px rgba(15, 23, 42, 0.06);
        }

        .offering-edit-card {
          border: 1px dashed rgba(30, 79, 163, 0.35);
          border-radius: 18px;
          padding: 16px;
          background: linear-gradient(180deg, rgba(244, 249, 255, 0.95) 0%, rgba(255, 255, 255, 0.98) 100%);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
        }

        .manage-kicker {
          margin-bottom: 8px;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #1e4fa3;
        }

        .admin-field {
          display: grid;
          gap: 8px;
        }

        .admin-label {
          font-size: 0.84rem;
          font-weight: 700;
          color: #334155;
        }

        .admin-input,
        .admin-textarea {
          width: 100%;
          border-radius: 12px;
          border: 1px solid rgba(15, 23, 42, 0.14);
          background: white;
          padding: 12px 14px;
          font: inherit;
          color: #0f172a;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.9),
            0 1px 2px rgba(15, 23, 42, 0.03);
        }

        .admin-textarea {
          min-height: 120px;
          resize: vertical;
        }

        .admin-textarea--lg {
          min-height: 240px;
        }

        .admin-check {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 600;
          color: #334155;
        }

        .table-badge {
          display: inline-flex;
          align-items: center;
          border-radius: 999px;
          padding: 6px 10px;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .table-badge.is-public {
          color: #166534;
          background: #dcfce7;
        }

        .table-badge.is-hidden {
          color: #9a3412;
          background: #ffedd5;
        }

        .table-wrapper {
          width: 100%;
          overflow-x: auto;
          border: 1px solid rgba(15, 23, 42, 0.1);
          border-radius: 14px;
          background: white;
        }

        .table-wrapper table {
          width: 100%;
          border-collapse: collapse;
          min-width: 760px;
        }

        .table-wrapper th,
        .table-wrapper td {
          padding: 12px 14px;
          border-bottom: 1px solid rgba(15, 23, 42, 0.08);
          text-align: left;
          vertical-align: top;
          font-size: 0.9rem;
          color: #1e293b;
        }

        .table-wrapper th {
          font-size: 0.72rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 800;
          color: #64748b;
          background: #f8fafc;
        }

        .table-subtext {
          font-size: 0.78rem;
          color: #64748b;
        }
      `}</style>
    </Box>
  );
}
