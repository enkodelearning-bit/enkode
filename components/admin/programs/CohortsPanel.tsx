import { Box, Button, Heading, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { JSX } from "react";

type AdminProgramOption = {
  id: string;
  title: string;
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
  title: string;
  status: string;
  offeringCount: number;
  offerings: AdminOfferingRecord[];
};

type CourseFormState = {
  mode: string;
  programId: string;
  title: string;
  slug: string;
  track: string;
  level: string;
  minAge: string;
  maxAge: string;
  blurb: string;
  image: string;
  sessionDates: string;
  offeringSlug: string;
  startDate: string;
  endDate: string;
  meetingPattern: string;
  meetingTime: string;
  timezone: string;
  learnMoreHref: string;
  sortOrder: string;
  featured: boolean;
  status: string;
};

type CourseProgramEditState = {
  title: string;
  slug: string;
  track: string;
  level: string;
  minAge: string;
  maxAge: string;
  blurb: string;
  description: string;
  image: string;
  learnMoreHref: string;
  enrollHref: string;
  sortOrder: string;
  featured: boolean;
  status: string;
};

type CourseOfferingEditState = {
  sessionDates: string;
  offeringSlug: string;
  startDate: string;
  endDate: string;
  meetingPattern: string;
  meetingTime: string;
  timezone: string;
  visibility: string;
  sortOrder: string;
  featured: boolean;
};

type ImageUploadFieldComponent = (props: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  folder: "free-sessions" | "courses" | "blogs";
  accessToken: string | null;
}) => JSX.Element;

type OfferingsTableComponent = (props: {
  offerings: AdminOfferingRecord[];
  editingOfferingId: string;
  onEdit: (offering: AdminOfferingRecord) => void;
  onDelete: (offering: AdminOfferingRecord) => void;
}) => JSX.Element;

type CohortsPanelProps = {
  courseForm: CourseFormState;
  setCourseForm: (value: CourseFormState) => void;
  submitForm: (section: string, endpoint: string, payload: Record<string, unknown>, onSuccess?: () => void) => Promise<void>;
  initialCourseForm: CourseFormState;
  cohortPrograms: AdminProgramOption[];
  accessToken: string | null;
  ImageUploadField: ImageUploadFieldComponent;
  submitting: string | null;
  programDirectoryCohorts: AdminProgramRecord[];
  selectedCohortProgramId: string;
  setSelectedCohortProgramId: (value: string) => void;
  selectedCohortProgram: AdminProgramRecord | null;
  courseProgramEditForm: CourseProgramEditState;
  setCourseProgramEditForm: (value: CourseProgramEditState) => void;
  handleProgramSave: (section: "freeSessions" | "cohorts") => Promise<void>;
  handleProgramDelete: (section: "freeSessions" | "cohorts") => Promise<void>;
  isAddingCohortOffering: boolean;
  setIsAddingCohortOffering: (value: boolean) => void;
  editingCohortOfferingId: string;
  setEditingCohortOfferingId: (value: string) => void;
  courseOfferingEditForm: CourseOfferingEditState;
  setCourseOfferingEditForm: (value: CourseOfferingEditState) => void;
  initialCourseOfferingEditForm: CourseOfferingEditState;
  OfferingsTable: OfferingsTableComponent;
  createCourseOfferingEditForm: (offering: AdminOfferingRecord) => CourseOfferingEditState;
  handleOfferingDelete: (section: "freeSessions" | "cohorts", offering: AdminOfferingRecord) => Promise<void>;
  newCohortOfferingForm: CourseOfferingEditState;
  setNewCohortOfferingForm: (value: CourseOfferingEditState) => void;
  handleOfferingCreate: (section: "freeSessions" | "cohorts") => Promise<void>;
  handleOfferingSave: (section: "freeSessions" | "cohorts") => Promise<void>;
};

export default function CohortsPanel({
  courseForm,
  setCourseForm,
  submitForm,
  initialCourseForm,
  cohortPrograms,
  accessToken,
  ImageUploadField,
  submitting,
  programDirectoryCohorts,
  selectedCohortProgramId,
  setSelectedCohortProgramId,
  selectedCohortProgram,
  courseProgramEditForm,
  setCourseProgramEditForm,
  handleProgramSave,
  handleProgramDelete,
  isAddingCohortOffering,
  setIsAddingCohortOffering,
  editingCohortOfferingId,
  setEditingCohortOfferingId,
  courseOfferingEditForm,
  setCourseOfferingEditForm,
  initialCourseOfferingEditForm,
  OfferingsTable,
  createCourseOfferingEditForm,
  handleOfferingDelete,
  newCohortOfferingForm,
  setNewCohortOfferingForm,
  handleOfferingCreate,
  handleOfferingSave,
}: CohortsPanelProps) {
  return (
    <Stack gap={10}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submitForm("create-cohort", "/api/admin/courses", courseForm, () => {
            setCourseForm(initialCourseForm);
          });
        }}
      >
        <Stack gap={6}>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
            <label className="admin-field">
              <span className="admin-label">Program Mode</span>
              <select
                className="admin-input"
                value={courseForm.mode}
                onChange={(event) =>
                  setCourseForm({
                    ...courseForm,
                    mode: event.target.value,
                    programId: event.target.value === "existing" ? courseForm.programId : "",
                  })
                }
              >
                <option value="create">Create new cohort program</option>
                <option value="existing">Add offering to existing cohort</option>
              </select>
            </label>
            {courseForm.mode === "existing" ? (
              <label className="admin-field">
                <span className="admin-label">Existing Cohort</span>
                <select
                  className="admin-input"
                  value={courseForm.programId}
                  onChange={(event) => setCourseForm({ ...courseForm, programId: event.target.value })}
                  required
                >
                  <option value="">Select a cohort</option>
                  {cohortPrograms.map((program) => (
                    <option key={program.id} value={program.id}>
                      {program.title} ({program.offeringCount} offering{program.offeringCount === 1 ? "" : "s"})
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </SimpleGrid>

          {courseForm.mode === "existing" && !cohortPrograms.length ? (
            <Box className="admin-helper-card">
              <Text fontWeight={700} color="#0f172a">No cohort programs yet.</Text>
              <Text mt={1} color="gray.600">Create the first cohort program, then you can add more offerings to it here.</Text>
            </Box>
          ) : null}

          {courseForm.mode === "create" ? (
            <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
              <label className="admin-field"><span className="admin-label">Title</span><input className="admin-input" value={courseForm.title} onChange={(event) => setCourseForm({ ...courseForm, title: event.target.value })} required /></label>
              <label className="admin-field"><span className="admin-label">Slug</span><input className="admin-input" value={courseForm.slug} onChange={(event) => setCourseForm({ ...courseForm, slug: event.target.value })} placeholder="Optional" /></label>
              <label className="admin-field"><span className="admin-label">Track Label</span><input className="admin-input" value={courseForm.track} onChange={(event) => setCourseForm({ ...courseForm, track: event.target.value })} placeholder="Python Foundations" required /></label>
              <label className="admin-field"><span className="admin-label">Level</span><input className="admin-input" value={courseForm.level} onChange={(event) => setCourseForm({ ...courseForm, level: event.target.value })} required /></label>
              <label className="admin-field"><span className="admin-label">Min Age</span><input className="admin-input" type="number" min="0" value={courseForm.minAge} onChange={(event) => setCourseForm({ ...courseForm, minAge: event.target.value })} placeholder="10" required /></label>
              <label className="admin-field"><span className="admin-label">Max Age</span><input className="admin-input" type="number" min="0" value={courseForm.maxAge} onChange={(event) => setCourseForm({ ...courseForm, maxAge: event.target.value })} placeholder="14" required /></label>
              <ImageUploadField
                label="Image"
                value={courseForm.image}
                onChange={(value) => setCourseForm({ ...courseForm, image: value })}
                folder="courses"
                accessToken={accessToken}
              />
              <label className="admin-field"><span className="admin-label">Learn More URL</span><input className="admin-input" value={courseForm.learnMoreHref} onChange={(event) => setCourseForm({ ...courseForm, learnMoreHref: event.target.value })} placeholder="Optional" /></label>
              <label className="admin-field"><span className="admin-label">Status</span><select className="admin-input" value={courseForm.status} onChange={(event) => setCourseForm({ ...courseForm, status: event.target.value })}><option value="published">Published</option><option value="draft">Draft</option></select></label>
            </SimpleGrid>
          ) : null}

          <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
            <label className="admin-field"><span className="admin-label">Display Dates</span><input className="admin-input" value={courseForm.sessionDates || ""} onChange={(event) => setCourseForm({ ...courseForm, sessionDates: event.target.value })} placeholder="July 13 - August 6, 2026" /></label>
            <label className="admin-field"><span className="admin-label">Offering Slug</span><input className="admin-input" value={courseForm.offeringSlug} onChange={(event) => setCourseForm({ ...courseForm, offeringSlug: event.target.value })} placeholder="Optional" /></label>
            <label className="admin-field"><span className="admin-label">Start Date</span><input className="admin-input" type="date" value={courseForm.startDate} onChange={(event) => setCourseForm({ ...courseForm, startDate: event.target.value })} /></label>
            <label className="admin-field"><span className="admin-label">End Date</span><input className="admin-input" type="date" value={courseForm.endDate} onChange={(event) => setCourseForm({ ...courseForm, endDate: event.target.value })} /></label>
            <label className="admin-field"><span className="admin-label">Meeting Pattern</span><input className="admin-input" value={courseForm.meetingPattern} onChange={(event) => setCourseForm({ ...courseForm, meetingPattern: event.target.value })} placeholder="Mon / Wed" /></label>
            <label className="admin-field"><span className="admin-label">Meeting Time</span><input className="admin-input" value={courseForm.meetingTime} onChange={(event) => setCourseForm({ ...courseForm, meetingTime: event.target.value })} placeholder="2:00 PM - 3:30 PM" /></label>
            <label className="admin-field"><span className="admin-label">Timezone</span><input className="admin-input" value={courseForm.timezone} onChange={(event) => setCourseForm({ ...courseForm, timezone: event.target.value })} placeholder="America/New_York" /></label>
            <label className="admin-field"><span className="admin-label">Sort Order</span><input className="admin-input" type="number" value={courseForm.sortOrder} onChange={(event) => setCourseForm({ ...courseForm, sortOrder: event.target.value })} /></label>
          </SimpleGrid>

          {courseForm.mode === "create" ? (
            <label className="admin-field"><span className="admin-label">Short Description</span><textarea className="admin-textarea" value={courseForm.blurb} onChange={(event) => setCourseForm({ ...courseForm, blurb: event.target.value })} required /></label>
          ) : null}
          <label className="admin-check"><input type="checkbox" checked={courseForm.featured} onChange={(event) => setCourseForm({ ...courseForm, featured: event.target.checked })} /> <span>Mark as featured</span></label>
          <Button type="submit" bg="#16335B" color="white" borderRadius="full" h="48px" _hover={{ bg: "#102748" }} loading={submitting === "create-cohort"} disabled={courseForm.mode === "existing" && !cohortPrograms.length}>
            {courseForm.mode === "existing" ? "Add Offering" : "Create Paid Cohort"}
          </Button>
        </Stack>
      </form>

      <Box className="manage-shell-card">
        <Stack gap={6}>
          <Heading size="md" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
            Manage Existing Cohorts
          </Heading>

          {programDirectoryCohorts.length ? (
            <>
              <label className="admin-field">
                <span className="admin-label">Choose a program</span>
                <select className="admin-input" value={selectedCohortProgramId} onChange={(event) => setSelectedCohortProgramId(event.target.value)}>
                  {programDirectoryCohorts.map((program) => (
                    <option key={program.id} value={program.id}>
                      {program.title} ({program.offeringCount} offering{program.offeringCount === 1 ? "" : "s"})
                    </option>
                  ))}
                </select>
              </label>

              {selectedCohortProgram ? (
                <SimpleGrid columns={{ base: 1, xl: 2 }} gap={6}>
                  <Box className="manage-card">
                    <Stack gap={5}>
                      <HStack justify="space-between" align="start" wrap="wrap">
                        <Box>
                          <Text className="manage-kicker">Program Details</Text>
                          <Heading size="md" fontFamily="'Sora', sans-serif">{selectedCohortProgram.title}</Heading>
                        </Box>
                        <span className={`table-badge ${selectedCohortProgram.status === "published" ? "is-public" : "is-hidden"}`}>{selectedCohortProgram.status}</span>
                      </HStack>

                      <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                        <label className="admin-field"><span className="admin-label">Title</span><input className="admin-input" value={courseProgramEditForm.title} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, title: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Slug</span><input className="admin-input" value={courseProgramEditForm.slug} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, slug: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Track Label</span><input className="admin-input" value={courseProgramEditForm.track} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, track: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Level</span><input className="admin-input" value={courseProgramEditForm.level} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, level: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Min Age</span><input className="admin-input" type="number" min="0" value={courseProgramEditForm.minAge} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, minAge: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Max Age</span><input className="admin-input" type="number" min="0" value={courseProgramEditForm.maxAge} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, maxAge: event.target.value })} /></label>
                        <ImageUploadField
                          label="Image"
                          value={courseProgramEditForm.image}
                          onChange={(value) => setCourseProgramEditForm({ ...courseProgramEditForm, image: value })}
                          folder="courses"
                          accessToken={accessToken}
                        />
                        <label className="admin-field"><span className="admin-label">Learn More URL</span><input className="admin-input" value={courseProgramEditForm.learnMoreHref} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, learnMoreHref: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Sort Order</span><input className="admin-input" type="number" value={courseProgramEditForm.sortOrder} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, sortOrder: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Status</span><select className="admin-input" value={courseProgramEditForm.status} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, status: event.target.value })}><option value="published">Published</option><option value="draft">Draft</option><option value="archived">Archived</option></select></label>
                      </SimpleGrid>
                      <label className="admin-field"><span className="admin-label">Short Description</span><textarea className="admin-textarea" value={courseProgramEditForm.blurb} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, blurb: event.target.value })} /></label>
                      <label className="admin-field"><span className="admin-label">Long Description</span><textarea className="admin-textarea" value={courseProgramEditForm.description} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, description: event.target.value })} /></label>
                      <label className="admin-check"><input type="checkbox" checked={courseProgramEditForm.featured} onChange={(event) => setCourseProgramEditForm({ ...courseProgramEditForm, featured: event.target.checked })} /> <span>Mark as featured</span></label>
                      <HStack gap={3} wrap="wrap">
                        <Button bg="#16335B" color="white" borderRadius="full" _hover={{ bg: "#102748" }} loading={submitting === "cohorts-program-save"} onClick={() => void handleProgramSave("cohorts")}>
                          Save Program
                        </Button>
                        <Button colorScheme="red" variant="outline" borderRadius="full" loading={submitting === "cohorts-program-delete"} onClick={() => void handleProgramDelete("cohorts")}>
                          Delete Program
                        </Button>
                      </HStack>
                    </Stack>
                  </Box>

                  <Box className="manage-card">
                    <Stack gap={5}>
                      <HStack justify="space-between" align="start" wrap="wrap">
                        <Box>
                          <Text className="manage-kicker">Offerings</Text>
                          <Heading size="md" fontFamily="'Sora', sans-serif">All runs for this program</Heading>
                        </Box>
                        <HStack gap={3} wrap="wrap" justify="end">
                          <Text color="gray.500">{selectedCohortProgram.offeringCount} offering{selectedCohortProgram.offeringCount === 1 ? "" : "s"}</Text>
                          <Button
                            size="sm"
                            variant="outline"
                            borderRadius="full"
                            onClick={() => {
                              setIsAddingCohortOffering(true);
                              setEditingCohortOfferingId("");
                              setCourseOfferingEditForm(initialCourseOfferingEditForm);
                            }}
                          >
                            Add Offering
                          </Button>
                        </HStack>
                      </HStack>

                      <OfferingsTable
                        offerings={selectedCohortProgram.offerings}
                        editingOfferingId={editingCohortOfferingId}
                        onEdit={(offering) => {
                          setEditingCohortOfferingId(offering.id);
                          setCourseOfferingEditForm(createCourseOfferingEditForm(offering));
                        }}
                        onDelete={(offering) => void handleOfferingDelete("cohorts", offering)}
                      />

                      {isAddingCohortOffering ? (
                        <Box className="offering-edit-card">
                          <Stack gap={4}>
                            <Heading size="sm" fontFamily="'Sora', sans-serif">Add Offering</Heading>
                            <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                              <label className="admin-field"><span className="admin-label">Display Dates</span><input className="admin-input" value={newCohortOfferingForm.sessionDates} onChange={(event) => setNewCohortOfferingForm({ ...newCohortOfferingForm, sessionDates: event.target.value })} placeholder="July 13 - August 6, 2026" /></label>
                              <label className="admin-field"><span className="admin-label">Offering Slug</span><input className="admin-input" value={newCohortOfferingForm.offeringSlug} onChange={(event) => setNewCohortOfferingForm({ ...newCohortOfferingForm, offeringSlug: event.target.value })} placeholder="Optional" /></label>
                              <label className="admin-field"><span className="admin-label">Start Date</span><input className="admin-input" type="date" value={newCohortOfferingForm.startDate} onChange={(event) => setNewCohortOfferingForm({ ...newCohortOfferingForm, startDate: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">End Date</span><input className="admin-input" type="date" value={newCohortOfferingForm.endDate} onChange={(event) => setNewCohortOfferingForm({ ...newCohortOfferingForm, endDate: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Meeting Pattern</span><input className="admin-input" value={newCohortOfferingForm.meetingPattern} onChange={(event) => setNewCohortOfferingForm({ ...newCohortOfferingForm, meetingPattern: event.target.value })} placeholder="Mon / Wed" /></label>
                              <label className="admin-field"><span className="admin-label">Meeting Time</span><input className="admin-input" value={newCohortOfferingForm.meetingTime} onChange={(event) => setNewCohortOfferingForm({ ...newCohortOfferingForm, meetingTime: event.target.value })} placeholder="2:00 PM - 3:30 PM" /></label>
                              <label className="admin-field"><span className="admin-label">Timezone</span><input className="admin-input" value={newCohortOfferingForm.timezone} onChange={(event) => setNewCohortOfferingForm({ ...newCohortOfferingForm, timezone: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Visibility</span><select className="admin-input" value={newCohortOfferingForm.visibility} onChange={(event) => setNewCohortOfferingForm({ ...newCohortOfferingForm, visibility: event.target.value })}><option value="public">Public</option><option value="hidden">Hidden</option></select></label>
                              <label className="admin-field"><span className="admin-label">Sort Order</span><input className="admin-input" type="number" value={newCohortOfferingForm.sortOrder} onChange={(event) => setNewCohortOfferingForm({ ...newCohortOfferingForm, sortOrder: event.target.value })} /></label>
                            </SimpleGrid>
                            <label className="admin-check"><input type="checkbox" checked={newCohortOfferingForm.featured} onChange={(event) => setNewCohortOfferingForm({ ...newCohortOfferingForm, featured: event.target.checked })} /> <span>Mark offering as featured</span></label>
                            <HStack gap={3} wrap="wrap">
                              <Button bg="#16335B" color="white" borderRadius="full" _hover={{ bg: "#102748" }} loading={submitting === "cohorts-offering-create"} onClick={() => void handleOfferingCreate("cohorts")}>
                                Add Offering
                              </Button>
                              <Button variant="outline" borderRadius="full" onClick={() => { setIsAddingCohortOffering(false); setNewCohortOfferingForm(initialCourseOfferingEditForm); }}>
                                Cancel
                              </Button>
                            </HStack>
                          </Stack>
                        </Box>
                      ) : null}

                      {editingCohortOfferingId ? (
                        <Box className="offering-edit-card">
                          <Stack gap={4}>
                            <Heading size="sm" fontFamily="'Sora', sans-serif">Edit Offering</Heading>
                            <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                              <label className="admin-field"><span className="admin-label">Display Dates</span><input className="admin-input" value={courseOfferingEditForm.sessionDates} onChange={(event) => setCourseOfferingEditForm({ ...courseOfferingEditForm, sessionDates: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Offering Slug</span><input className="admin-input" value={courseOfferingEditForm.offeringSlug} onChange={(event) => setCourseOfferingEditForm({ ...courseOfferingEditForm, offeringSlug: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Start Date</span><input className="admin-input" type="date" value={courseOfferingEditForm.startDate} onChange={(event) => setCourseOfferingEditForm({ ...courseOfferingEditForm, startDate: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">End Date</span><input className="admin-input" type="date" value={courseOfferingEditForm.endDate} onChange={(event) => setCourseOfferingEditForm({ ...courseOfferingEditForm, endDate: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Meeting Pattern</span><input className="admin-input" value={courseOfferingEditForm.meetingPattern} onChange={(event) => setCourseOfferingEditForm({ ...courseOfferingEditForm, meetingPattern: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Meeting Time</span><input className="admin-input" value={courseOfferingEditForm.meetingTime} onChange={(event) => setCourseOfferingEditForm({ ...courseOfferingEditForm, meetingTime: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Timezone</span><input className="admin-input" value={courseOfferingEditForm.timezone} onChange={(event) => setCourseOfferingEditForm({ ...courseOfferingEditForm, timezone: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Visibility</span><select className="admin-input" value={courseOfferingEditForm.visibility} onChange={(event) => setCourseOfferingEditForm({ ...courseOfferingEditForm, visibility: event.target.value })}><option value="public">Public</option><option value="hidden">Hidden</option></select></label>
                              <label className="admin-field"><span className="admin-label">Sort Order</span><input className="admin-input" type="number" value={courseOfferingEditForm.sortOrder} onChange={(event) => setCourseOfferingEditForm({ ...courseOfferingEditForm, sortOrder: event.target.value })} /></label>
                            </SimpleGrid>
                            <label className="admin-check"><input type="checkbox" checked={courseOfferingEditForm.featured} onChange={(event) => setCourseOfferingEditForm({ ...courseOfferingEditForm, featured: event.target.checked })} /> <span>Mark offering as featured</span></label>
                            <HStack gap={3} wrap="wrap">
                              <Button bg="#16335B" color="white" borderRadius="full" _hover={{ bg: "#102748" }} loading={submitting === "cohorts-offering-save"} onClick={() => void handleOfferingSave("cohorts")}>
                                Save Offering
                              </Button>
                              <Button variant="outline" borderRadius="full" onClick={() => { setEditingCohortOfferingId(""); setCourseOfferingEditForm(initialCourseOfferingEditForm); }}>
                                Cancel
                              </Button>
                            </HStack>
                          </Stack>
                        </Box>
                      ) : null}
                    </Stack>
                  </Box>
                </SimpleGrid>
              ) : null}
            </>
          ) : (
            <Box className="admin-helper-card">
              <Text fontWeight={700} color="#0f172a">No cohort programs in the database yet.</Text>
              <Text mt={1} color="gray.600">Create your first cohort above and it will appear here automatically.</Text>
            </Box>
          )}
        </Stack>
      </Box>
    </Stack>
  );
}

