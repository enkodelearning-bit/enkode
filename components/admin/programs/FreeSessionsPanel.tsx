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

type FreeFormState = {
  mode: string;
  programId: string;
  title: string;
  slug: string;
  pageTitle: string;
  level: string;
  minAge: string;
  maxAge: string;
  sessionDates: string;
  offeringSlug: string;
  startDate: string;
  endDate: string;
  meetingTime: string;
  timezone: string;
  registerUrl: string;
  image: string;
  description: string;
  bulletsText: string;
  format: string;
  heroBadgeLabel: string;
  sortOrder: string;
  featured: boolean;
  status: string;
};

type FreeProgramEditState = {
  title: string;
  slug: string;
  pageTitle: string;
  level: string;
  minAge: string;
  maxAge: string;
  registerUrl: string;
  image: string;
  description: string;
  bulletsText: string;
  format: string;
  heroBadgeLabel: string;
  enrollHref: string;
  detailPath: string;
  backHref: string;
  sortOrder: string;
  featured: boolean;
  status: string;
};

type FreeOfferingEditState = {
  sessionDates: string;
  offeringSlug: string;
  startDate: string;
  endDate: string;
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

type FreeSessionsPanelProps = {
  freeForm: FreeFormState;
  setFreeForm: (value: FreeFormState) => void;
  submitForm: (section: string, endpoint: string, payload: Record<string, unknown>, onSuccess?: () => void) => Promise<void>;
  initialFreeForm: FreeFormState;
  freeSessionPrograms: AdminProgramOption[];
  accessToken: string | null;
  ImageUploadField: ImageUploadFieldComponent;
  submitting: string | null;
  programDirectoryFreeSessions: AdminProgramRecord[];
  selectedFreeProgramId: string;
  setSelectedFreeProgramId: (value: string) => void;
  selectedFreeProgram: AdminProgramRecord | null;
  freeProgramEditForm: FreeProgramEditState;
  setFreeProgramEditForm: (value: FreeProgramEditState) => void;
  handleProgramSave: (section: "freeSessions" | "cohorts") => Promise<void>;
  handleProgramDelete: (section: "freeSessions" | "cohorts") => Promise<void>;
  isAddingFreeOffering: boolean;
  setIsAddingFreeOffering: (value: boolean) => void;
  editingFreeOfferingId: string;
  setEditingFreeOfferingId: (value: string) => void;
  freeOfferingEditForm: FreeOfferingEditState;
  setFreeOfferingEditForm: (value: FreeOfferingEditState) => void;
  initialFreeOfferingEditForm: FreeOfferingEditState;
  OfferingsTable: OfferingsTableComponent;
  createFreeOfferingEditForm: (offering: AdminOfferingRecord) => FreeOfferingEditState;
  handleOfferingDelete: (section: "freeSessions" | "cohorts", offering: AdminOfferingRecord) => Promise<void>;
  newFreeOfferingForm: FreeOfferingEditState;
  setNewFreeOfferingForm: (value: FreeOfferingEditState) => void;
  handleOfferingCreate: (section: "freeSessions" | "cohorts") => Promise<void>;
  handleOfferingSave: (section: "freeSessions" | "cohorts") => Promise<void>;
};

export default function FreeSessionsPanel({
  freeForm,
  setFreeForm,
  submitForm,
  initialFreeForm,
  freeSessionPrograms,
  accessToken,
  ImageUploadField,
  submitting,
  programDirectoryFreeSessions,
  selectedFreeProgramId,
  setSelectedFreeProgramId,
  selectedFreeProgram,
  freeProgramEditForm,
  setFreeProgramEditForm,
  handleProgramSave,
  handleProgramDelete,
  isAddingFreeOffering,
  setIsAddingFreeOffering,
  editingFreeOfferingId,
  setEditingFreeOfferingId,
  freeOfferingEditForm,
  setFreeOfferingEditForm,
  initialFreeOfferingEditForm,
  OfferingsTable,
  createFreeOfferingEditForm,
  handleOfferingDelete,
  newFreeOfferingForm,
  setNewFreeOfferingForm,
  handleOfferingCreate,
  handleOfferingSave,
}: FreeSessionsPanelProps) {
  return (
    <Stack gap={10}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submitForm("create-free", "/api/admin/free-sessions", freeForm, () => {
            setFreeForm(initialFreeForm);
          });
        }}
      >
        <Stack gap={6}>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
            <label className="admin-field">
              <span className="admin-label">Program Mode</span>
              <select
                className="admin-input"
                value={freeForm.mode}
                onChange={(event) =>
                  setFreeForm({
                    ...freeForm,
                    mode: event.target.value,
                    programId: event.target.value === "existing" ? freeForm.programId : "",
                  })
                }
              >
                <option value="create">Create new free session program</option>
                <option value="existing">Add offering to existing free session</option>
              </select>
            </label>
            {freeForm.mode === "existing" ? (
              <label className="admin-field">
                <span className="admin-label">Existing Program</span>
                <select
                  className="admin-input"
                  value={freeForm.programId}
                  onChange={(event) => setFreeForm({ ...freeForm, programId: event.target.value })}
                  required
                >
                  <option value="">Select a free session</option>
                  {freeSessionPrograms.map((program) => (
                    <option key={program.id} value={program.id}>
                      {program.title} ({program.offeringCount} offering{program.offeringCount === 1 ? "" : "s"})
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </SimpleGrid>

          {freeForm.mode === "existing" && !freeSessionPrograms.length ? (
            <Box className="admin-helper-card">
              <Text fontWeight={700} color="#0f172a">
                No free session programs yet.
              </Text>
              <Text mt={1} color="gray.600">
                Create the first free session program, then you can add more offerings to it here.
              </Text>
            </Box>
          ) : null}

          {freeForm.mode === "create" ? (
            <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
              <label className="admin-field"><span className="admin-label">Title</span><input className="admin-input" value={freeForm.title} onChange={(event) => setFreeForm({ ...freeForm, title: event.target.value })} required /></label>
              <label className="admin-field"><span className="admin-label">Slug</span><input className="admin-input" value={freeForm.slug} onChange={(event) => setFreeForm({ ...freeForm, slug: event.target.value })} placeholder="Optional" /></label>
              <label className="admin-field"><span className="admin-label">Page Title</span><input className="admin-input" value={freeForm.pageTitle} onChange={(event) => setFreeForm({ ...freeForm, pageTitle: event.target.value })} placeholder="Optional" /></label>
              <label className="admin-field"><span className="admin-label">Level</span><input className="admin-input" value={freeForm.level} onChange={(event) => setFreeForm({ ...freeForm, level: event.target.value })} required /></label>
              <label className="admin-field"><span className="admin-label">Min Age</span><input className="admin-input" type="number" min="0" value={freeForm.minAge} onChange={(event) => setFreeForm({ ...freeForm, minAge: event.target.value })} placeholder="10" required /></label>
              <label className="admin-field"><span className="admin-label">Max Age</span><input className="admin-input" type="number" min="0" value={freeForm.maxAge} onChange={(event) => setFreeForm({ ...freeForm, maxAge: event.target.value })} placeholder="13" required /></label>
              <label className="admin-field"><span className="admin-label">Register URL</span><input className="admin-input" value={freeForm.registerUrl} onChange={(event) => setFreeForm({ ...freeForm, registerUrl: event.target.value })} placeholder="https://..." required /></label>
              <ImageUploadField
                label="Image"
                value={freeForm.image}
                onChange={(value) => setFreeForm({ ...freeForm, image: value })}
                folder="free-sessions"
                accessToken={accessToken}
              />
              <label className="admin-field"><span className="admin-label">Format</span><input className="admin-input" value={freeForm.format} onChange={(event) => setFreeForm({ ...freeForm, format: event.target.value })} /></label>
              <label className="admin-field"><span className="admin-label">Hero Badge Label</span><input className="admin-input" value={freeForm.heroBadgeLabel} onChange={(event) => setFreeForm({ ...freeForm, heroBadgeLabel: event.target.value })} /></label>
              <label className="admin-field"><span className="admin-label">Status</span><select className="admin-input" value={freeForm.status} onChange={(event) => setFreeForm({ ...freeForm, status: event.target.value })}><option value="published">Published</option><option value="draft">Draft</option></select></label>
            </SimpleGrid>
          ) : null}

          <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
            <label className="admin-field"><span className="admin-label">Session Dates</span><input className="admin-input" value={freeForm.sessionDates} onChange={(event) => setFreeForm({ ...freeForm, sessionDates: event.target.value })} placeholder="April 12, 2026" required /></label>
            <label className="admin-field"><span className="admin-label">Offering Slug</span><input className="admin-input" value={freeForm.offeringSlug} onChange={(event) => setFreeForm({ ...freeForm, offeringSlug: event.target.value })} placeholder="Optional" /></label>
            <label className="admin-field"><span className="admin-label">Start Date</span><input className="admin-input" type="date" value={freeForm.startDate} onChange={(event) => setFreeForm({ ...freeForm, startDate: event.target.value })} /></label>
            <label className="admin-field"><span className="admin-label">End Date</span><input className="admin-input" type="date" value={freeForm.endDate} onChange={(event) => setFreeForm({ ...freeForm, endDate: event.target.value })} /></label>
            <label className="admin-field"><span className="admin-label">Meeting Time</span><input className="admin-input" value={freeForm.meetingTime} onChange={(event) => setFreeForm({ ...freeForm, meetingTime: event.target.value })} placeholder="5:00 PM - 6:00 PM" /></label>
            <label className="admin-field"><span className="admin-label">Timezone</span><input className="admin-input" value={freeForm.timezone} onChange={(event) => setFreeForm({ ...freeForm, timezone: event.target.value })} placeholder="America/New_York" /></label>
            <label className="admin-field"><span className="admin-label">Sort Order</span><input className="admin-input" type="number" value={freeForm.sortOrder} onChange={(event) => setFreeForm({ ...freeForm, sortOrder: event.target.value })} /></label>
          </SimpleGrid>

          {freeForm.mode === "create" ? (
            <>
              <label className="admin-field"><span className="admin-label">Description</span><textarea className="admin-textarea" value={freeForm.description} onChange={(event) => setFreeForm({ ...freeForm, description: event.target.value })} required /></label>
              <label className="admin-field"><span className="admin-label">Bullets</span><textarea className="admin-textarea" value={freeForm.bulletsText} onChange={(event) => setFreeForm({ ...freeForm, bulletsText: event.target.value })} placeholder="One bullet per line" /></label>
            </>
          ) : null}
          <label className="admin-check"><input type="checkbox" checked={freeForm.featured} onChange={(event) => setFreeForm({ ...freeForm, featured: event.target.checked })} /> <span>Mark as featured</span></label>
          <Button type="submit" bg="#16335B" color="white" borderRadius="full" h="48px" _hover={{ bg: "#102748" }} loading={submitting === "create-free"} disabled={freeForm.mode === "existing" && !freeSessionPrograms.length}>
            {freeForm.mode === "existing" ? "Add Offering" : "Create Free Session"}
          </Button>
        </Stack>
      </form>

      <Box className="manage-shell-card">
        <Stack gap={6}>
          <Heading size="md" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
            Manage Existing Free Sessions
          </Heading>

          {programDirectoryFreeSessions.length ? (
            <>
              <label className="admin-field">
                <span className="admin-label">Choose a program</span>
                <select className="admin-input" value={selectedFreeProgramId} onChange={(event) => setSelectedFreeProgramId(event.target.value)}>
                  {programDirectoryFreeSessions.map((program) => (
                    <option key={program.id} value={program.id}>
                      {program.title} ({program.offeringCount} offering{program.offeringCount === 1 ? "" : "s"})
                    </option>
                  ))}
                </select>
              </label>

              {selectedFreeProgram ? (
                <SimpleGrid columns={{ base: 1, xl: 2 }} gap={6}>
                  <Box className="manage-card">
                    <Stack gap={5}>
                      <HStack justify="space-between" align="start" wrap="wrap">
                        <Box>
                          <Text className="manage-kicker">Program Details</Text>
                          <Heading size="md" fontFamily="'Sora', sans-serif">{selectedFreeProgram.title}</Heading>
                        </Box>
                        <span className={`table-badge ${selectedFreeProgram.status === "published" ? "is-public" : "is-hidden"}`}>{selectedFreeProgram.status}</span>
                      </HStack>

                      <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                        <label className="admin-field"><span className="admin-label">Title</span><input className="admin-input" value={freeProgramEditForm.title} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, title: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Slug</span><input className="admin-input" value={freeProgramEditForm.slug} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, slug: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Page Title</span><input className="admin-input" value={freeProgramEditForm.pageTitle} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, pageTitle: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Level</span><input className="admin-input" value={freeProgramEditForm.level} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, level: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Min Age</span><input className="admin-input" type="number" min="0" value={freeProgramEditForm.minAge} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, minAge: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Max Age</span><input className="admin-input" type="number" min="0" value={freeProgramEditForm.maxAge} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, maxAge: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Register URL</span><input className="admin-input" value={freeProgramEditForm.registerUrl} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, registerUrl: event.target.value })} /></label>
                        <ImageUploadField
                          label="Image"
                          value={freeProgramEditForm.image}
                          onChange={(value) => setFreeProgramEditForm({ ...freeProgramEditForm, image: value })}
                          folder="free-sessions"
                          accessToken={accessToken}
                        />
                        <label className="admin-field"><span className="admin-label">Format</span><input className="admin-input" value={freeProgramEditForm.format} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, format: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Hero Badge</span><input className="admin-input" value={freeProgramEditForm.heroBadgeLabel} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, heroBadgeLabel: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Sort Order</span><input className="admin-input" type="number" value={freeProgramEditForm.sortOrder} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, sortOrder: event.target.value })} /></label>
                        <label className="admin-field"><span className="admin-label">Status</span><select className="admin-input" value={freeProgramEditForm.status} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, status: event.target.value })}><option value="published">Published</option><option value="draft">Draft</option><option value="archived">Archived</option></select></label>
                      </SimpleGrid>
                      <label className="admin-field"><span className="admin-label">Description</span><textarea className="admin-textarea" value={freeProgramEditForm.description} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, description: event.target.value })} /></label>
                      <label className="admin-field"><span className="admin-label">Bullets</span><textarea className="admin-textarea" value={freeProgramEditForm.bulletsText} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, bulletsText: event.target.value })} placeholder="One bullet per line" /></label>
                      <label className="admin-check"><input type="checkbox" checked={freeProgramEditForm.featured} onChange={(event) => setFreeProgramEditForm({ ...freeProgramEditForm, featured: event.target.checked })} /> <span>Mark as featured</span></label>
                      <HStack gap={3} wrap="wrap">
                        <Button bg="#16335B" color="white" borderRadius="full" _hover={{ bg: "#102748" }} loading={submitting === "freeSessions-program-save"} onClick={() => void handleProgramSave("freeSessions")}>
                          Save Program
                        </Button>
                        <Button colorScheme="red" variant="outline" borderRadius="full" loading={submitting === "freeSessions-program-delete"} onClick={() => void handleProgramDelete("freeSessions")}>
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
                          <Text color="gray.500">{selectedFreeProgram.offeringCount} offering{selectedFreeProgram.offeringCount === 1 ? "" : "s"}</Text>
                          <Button
                            size="sm"
                            variant="outline"
                            borderRadius="full"
                            onClick={() => {
                              setIsAddingFreeOffering(true);
                              setEditingFreeOfferingId("");
                              setFreeOfferingEditForm(initialFreeOfferingEditForm);
                            }}
                          >
                            Add Offering
                          </Button>
                        </HStack>
                      </HStack>

                      <OfferingsTable
                        offerings={selectedFreeProgram.offerings}
                        editingOfferingId={editingFreeOfferingId}
                        onEdit={(offering) => {
                          setEditingFreeOfferingId(offering.id);
                          setFreeOfferingEditForm(createFreeOfferingEditForm(offering));
                        }}
                        onDelete={(offering) => void handleOfferingDelete("freeSessions", offering)}
                      />

                      {isAddingFreeOffering ? (
                        <Box className="offering-edit-card">
                          <Stack gap={4}>
                            <Heading size="sm" fontFamily="'Sora', sans-serif">Add Offering</Heading>
                            <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                              <label className="admin-field"><span className="admin-label">Session Dates</span><input className="admin-input" value={newFreeOfferingForm.sessionDates} onChange={(event) => setNewFreeOfferingForm({ ...newFreeOfferingForm, sessionDates: event.target.value })} placeholder="April 12, 2026" /></label>
                              <label className="admin-field"><span className="admin-label">Offering Slug</span><input className="admin-input" value={newFreeOfferingForm.offeringSlug} onChange={(event) => setNewFreeOfferingForm({ ...newFreeOfferingForm, offeringSlug: event.target.value })} placeholder="Optional" /></label>
                              <label className="admin-field"><span className="admin-label">Start Date</span><input className="admin-input" type="date" value={newFreeOfferingForm.startDate} onChange={(event) => setNewFreeOfferingForm({ ...newFreeOfferingForm, startDate: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">End Date</span><input className="admin-input" type="date" value={newFreeOfferingForm.endDate} onChange={(event) => setNewFreeOfferingForm({ ...newFreeOfferingForm, endDate: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Meeting Time</span><input className="admin-input" value={newFreeOfferingForm.meetingTime} onChange={(event) => setNewFreeOfferingForm({ ...newFreeOfferingForm, meetingTime: event.target.value })} placeholder="5:00 PM - 6:00 PM" /></label>
                              <label className="admin-field"><span className="admin-label">Timezone</span><input className="admin-input" value={newFreeOfferingForm.timezone} onChange={(event) => setNewFreeOfferingForm({ ...newFreeOfferingForm, timezone: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Visibility</span><select className="admin-input" value={newFreeOfferingForm.visibility} onChange={(event) => setNewFreeOfferingForm({ ...newFreeOfferingForm, visibility: event.target.value })}><option value="public">Public</option><option value="hidden">Hidden</option></select></label>
                              <label className="admin-field"><span className="admin-label">Sort Order</span><input className="admin-input" type="number" value={newFreeOfferingForm.sortOrder} onChange={(event) => setNewFreeOfferingForm({ ...newFreeOfferingForm, sortOrder: event.target.value })} /></label>
                            </SimpleGrid>
                            <label className="admin-check"><input type="checkbox" checked={newFreeOfferingForm.featured} onChange={(event) => setNewFreeOfferingForm({ ...newFreeOfferingForm, featured: event.target.checked })} /> <span>Mark offering as featured</span></label>
                            <HStack gap={3} wrap="wrap">
                              <Button bg="#16335B" color="white" borderRadius="full" _hover={{ bg: "#102748" }} loading={submitting === "freeSessions-offering-create"} onClick={() => void handleOfferingCreate("freeSessions")}>
                                Add Offering
                              </Button>
                              <Button variant="outline" borderRadius="full" onClick={() => { setIsAddingFreeOffering(false); setNewFreeOfferingForm(initialFreeOfferingEditForm); }}>
                                Cancel
                              </Button>
                            </HStack>
                          </Stack>
                        </Box>
                      ) : null}

                      {editingFreeOfferingId ? (
                        <Box className="offering-edit-card">
                          <Stack gap={4}>
                            <Heading size="sm" fontFamily="'Sora', sans-serif">Edit Offering</Heading>
                            <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                              <label className="admin-field"><span className="admin-label">Session Dates</span><input className="admin-input" value={freeOfferingEditForm.sessionDates} onChange={(event) => setFreeOfferingEditForm({ ...freeOfferingEditForm, sessionDates: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Offering Slug</span><input className="admin-input" value={freeOfferingEditForm.offeringSlug} onChange={(event) => setFreeOfferingEditForm({ ...freeOfferingEditForm, offeringSlug: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Start Date</span><input className="admin-input" type="date" value={freeOfferingEditForm.startDate} onChange={(event) => setFreeOfferingEditForm({ ...freeOfferingEditForm, startDate: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">End Date</span><input className="admin-input" type="date" value={freeOfferingEditForm.endDate} onChange={(event) => setFreeOfferingEditForm({ ...freeOfferingEditForm, endDate: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Meeting Time</span><input className="admin-input" value={freeOfferingEditForm.meetingTime} onChange={(event) => setFreeOfferingEditForm({ ...freeOfferingEditForm, meetingTime: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Timezone</span><input className="admin-input" value={freeOfferingEditForm.timezone} onChange={(event) => setFreeOfferingEditForm({ ...freeOfferingEditForm, timezone: event.target.value })} /></label>
                              <label className="admin-field"><span className="admin-label">Visibility</span><select className="admin-input" value={freeOfferingEditForm.visibility} onChange={(event) => setFreeOfferingEditForm({ ...freeOfferingEditForm, visibility: event.target.value })}><option value="public">Public</option><option value="hidden">Hidden</option></select></label>
                              <label className="admin-field"><span className="admin-label">Sort Order</span><input className="admin-input" type="number" value={freeOfferingEditForm.sortOrder} onChange={(event) => setFreeOfferingEditForm({ ...freeOfferingEditForm, sortOrder: event.target.value })} /></label>
                            </SimpleGrid>
                            <label className="admin-check"><input type="checkbox" checked={freeOfferingEditForm.featured} onChange={(event) => setFreeOfferingEditForm({ ...freeOfferingEditForm, featured: event.target.checked })} /> <span>Mark offering as featured</span></label>
                            <HStack gap={3} wrap="wrap">
                              <Button bg="#16335B" color="white" borderRadius="full" _hover={{ bg: "#102748" }} loading={submitting === "freeSessions-offering-save"} onClick={() => void handleOfferingSave("freeSessions")}>
                                Save Offering
                              </Button>
                              <Button variant="outline" borderRadius="full" onClick={() => { setEditingFreeOfferingId(""); setFreeOfferingEditForm(initialFreeOfferingEditForm); }}>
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
              <Text fontWeight={700} color="#0f172a">No free session programs in the database yet.</Text>
              <Text mt={1} color="gray.600">Create your first program above and it will appear here automatically.</Text>
            </Box>
          )}
        </Stack>
      </Box>
    </Stack>
  );
}

