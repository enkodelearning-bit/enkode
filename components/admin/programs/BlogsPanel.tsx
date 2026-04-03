import { Box, Button, Heading, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { JSX } from "react";

type AdminBlogRecord = {
  id: string;
  title: string;
  status: string;
};

type BlogFormState = {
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

type ImageUploadFieldComponent = (props: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  folder: "free-sessions" | "courses" | "blogs";
  accessToken: string | null;
}) => JSX.Element;

type BlogsPanelProps = {
  blogForm: BlogFormState;
  setBlogForm: (value: BlogFormState) => void;
  submitForm: (section: string, endpoint: string, payload: Record<string, unknown>, onSuccess?: () => void) => Promise<void>;
  initialBlogForm: BlogFormState;
  ImageUploadField: ImageUploadFieldComponent;
  accessToken: string | null;
  submitting: string | null;
  blogs: AdminBlogRecord[];
  selectedBlogId: string;
  setSelectedBlogId: (value: string) => void;
  selectedBlog: AdminBlogRecord | null;
  blogEditForm: BlogFormState;
  setBlogEditForm: (value: BlogFormState) => void;
  handleBlogSave: () => Promise<void>;
  handleBlogDelete: () => Promise<void>;
};

export default function BlogsPanel({
  blogForm,
  setBlogForm,
  submitForm,
  initialBlogForm,
  ImageUploadField,
  accessToken,
  submitting,
  blogs,
  selectedBlogId,
  setSelectedBlogId,
  selectedBlog,
  blogEditForm,
  setBlogEditForm,
  handleBlogSave,
  handleBlogDelete,
}: BlogsPanelProps) {
  return (
    <Stack gap={10}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submitForm("create-blog", "/api/admin/blogs", blogForm, () => {
            setBlogForm({ ...initialBlogForm, publishedAt: new Date().toISOString().slice(0, 10) });
          });
        }}
      >
        <Stack gap={6}>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
            <label className="admin-field"><span className="admin-label">Title</span><input className="admin-input" value={blogForm.title} onChange={(event) => setBlogForm({ ...blogForm, title: event.target.value })} required /></label>
            <label className="admin-field"><span className="admin-label">Slug</span><input className="admin-input" value={blogForm.slug} onChange={(event) => setBlogForm({ ...blogForm, slug: event.target.value })} placeholder="Optional" /></label>
            <label className="admin-field"><span className="admin-label">Category</span><input className="admin-input" value={blogForm.category} onChange={(event) => setBlogForm({ ...blogForm, category: event.target.value })} /></label>
            <label className="admin-field"><span className="admin-label">Published Date</span><input className="admin-input" type="date" value={blogForm.publishedAt} onChange={(event) => setBlogForm({ ...blogForm, publishedAt: event.target.value })} required /></label>
            <ImageUploadField
              label="Image"
              value={blogForm.image}
              onChange={(value) => setBlogForm({ ...blogForm, image: value })}
              folder="blogs"
              accessToken={accessToken}
            />
            <label className="admin-field"><span className="admin-label">Status</span><select className="admin-input" value={blogForm.status} onChange={(event) => setBlogForm({ ...blogForm, status: event.target.value })}><option value="published">Published</option><option value="draft">Draft</option></select></label>
          </SimpleGrid>

          <label className="admin-field"><span className="admin-label">Description</span><textarea className="admin-textarea" value={blogForm.description} onChange={(event) => setBlogForm({ ...blogForm, description: event.target.value })} required /></label>
          <label className="admin-field"><span className="admin-label">Excerpt</span><textarea className="admin-textarea" value={blogForm.excerpt} onChange={(event) => setBlogForm({ ...blogForm, excerpt: event.target.value })} placeholder="Optional short card summary" /></label>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
            <label className="admin-field"><span className="admin-label">SEO Title</span><input className="admin-input" value={blogForm.seoTitle} onChange={(event) => setBlogForm({ ...blogForm, seoTitle: event.target.value })} /></label>
            <label className="admin-field"><span className="admin-label">SEO Description</span><input className="admin-input" value={blogForm.seoDescription} onChange={(event) => setBlogForm({ ...blogForm, seoDescription: event.target.value })} /></label>
          </SimpleGrid>
          <label className="admin-field"><span className="admin-label">Markdown Content</span><textarea className="admin-textarea admin-textarea--lg" value={blogForm.contentMarkdown} onChange={(event) => setBlogForm({ ...blogForm, contentMarkdown: event.target.value })} required placeholder="# Title\n\nWrite your post here..." /></label>
          <label className="admin-check"><input type="checkbox" checked={blogForm.featured} onChange={(event) => setBlogForm({ ...blogForm, featured: event.target.checked })} /> <span>Mark as featured</span></label>
          <Button type="submit" bg="#16335B" color="white" borderRadius="full" h="48px" _hover={{ bg: "#102748" }} loading={submitting === "create-blog"}>Create Blog Post</Button>
        </Stack>
      </form>

      <Box className="manage-shell-card">
        <Stack gap={6}>
          <Heading size="md" fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a">
            Manage Blog Posts
          </Heading>

          {blogs.length ? (
            <>
              <label className="admin-field">
                <span className="admin-label">Choose a post</span>
                <select className="admin-input" value={selectedBlogId} onChange={(event) => setSelectedBlogId(event.target.value)}>
                  {blogs.map((post) => (
                    <option key={post.id} value={post.id}>
                      {post.title} ({post.status})
                    </option>
                  ))}
                </select>
              </label>

              {selectedBlog ? (
                <Box className="manage-card">
                  <Stack gap={5}>
                    <HStack justify="space-between" align="start" wrap="wrap">
                      <Box>
                        <Text className="manage-kicker">Blog Details</Text>
                        <Heading size="md" fontFamily="'Sora', sans-serif">{selectedBlog.title}</Heading>
                      </Box>
                      <span className={`table-badge ${selectedBlog.status === "published" ? "is-public" : "is-hidden"}`}>{selectedBlog.status}</span>
                    </HStack>

                    <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                      <label className="admin-field"><span className="admin-label">Title</span><input className="admin-input" value={blogEditForm.title} onChange={(event) => setBlogEditForm({ ...blogEditForm, title: event.target.value })} /></label>
                      <label className="admin-field"><span className="admin-label">Slug</span><input className="admin-input" value={blogEditForm.slug} onChange={(event) => setBlogEditForm({ ...blogEditForm, slug: event.target.value })} /></label>
                      <label className="admin-field"><span className="admin-label">Category</span><input className="admin-input" value={blogEditForm.category} onChange={(event) => setBlogEditForm({ ...blogEditForm, category: event.target.value })} /></label>
                      <label className="admin-field"><span className="admin-label">Published Date</span><input className="admin-input" type="date" value={blogEditForm.publishedAt} onChange={(event) => setBlogEditForm({ ...blogEditForm, publishedAt: event.target.value })} /></label>
                      <ImageUploadField
                        label="Image"
                        value={blogEditForm.image}
                        onChange={(value) => setBlogEditForm({ ...blogEditForm, image: value })}
                        folder="blogs"
                        accessToken={accessToken}
                      />
                      <label className="admin-field"><span className="admin-label">Status</span><select className="admin-input" value={blogEditForm.status} onChange={(event) => setBlogEditForm({ ...blogEditForm, status: event.target.value })}><option value="published">Published</option><option value="draft">Draft</option><option value="archived">Archived</option></select></label>
                    </SimpleGrid>

                    <label className="admin-field"><span className="admin-label">Description</span><textarea className="admin-textarea" value={blogEditForm.description} onChange={(event) => setBlogEditForm({ ...blogEditForm, description: event.target.value })} /></label>
                    <label className="admin-field"><span className="admin-label">Excerpt</span><textarea className="admin-textarea" value={blogEditForm.excerpt} onChange={(event) => setBlogEditForm({ ...blogEditForm, excerpt: event.target.value })} /></label>
                    <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                      <label className="admin-field"><span className="admin-label">SEO Title</span><input className="admin-input" value={blogEditForm.seoTitle} onChange={(event) => setBlogEditForm({ ...blogEditForm, seoTitle: event.target.value })} /></label>
                      <label className="admin-field"><span className="admin-label">SEO Description</span><input className="admin-input" value={blogEditForm.seoDescription} onChange={(event) => setBlogEditForm({ ...blogEditForm, seoDescription: event.target.value })} /></label>
                    </SimpleGrid>
                    <label className="admin-field"><span className="admin-label">Markdown Content</span><textarea className="admin-textarea admin-textarea--lg" value={blogEditForm.contentMarkdown} onChange={(event) => setBlogEditForm({ ...blogEditForm, contentMarkdown: event.target.value })} /></label>
                    <label className="admin-check"><input type="checkbox" checked={blogEditForm.featured} onChange={(event) => setBlogEditForm({ ...blogEditForm, featured: event.target.checked })} /> <span>Mark as featured</span></label>
                    <HStack gap={3} wrap="wrap">
                      <Button bg="#16335B" color="white" borderRadius="full" _hover={{ bg: "#102748" }} loading={submitting === "blog-save"} onClick={handleBlogSave}>
                        Save Blog Post
                      </Button>
                      <Button colorScheme="red" variant="outline" borderRadius="full" loading={submitting === "blog-delete"} onClick={handleBlogDelete}>
                        Delete Blog Post
                      </Button>
                    </HStack>
                  </Stack>
                </Box>
              ) : null}
            </>
          ) : (
            <Box className="admin-helper-card">
              <Text fontWeight={700} color="#0f172a">No blog posts in the database yet.</Text>
              <Text mt={1} color="gray.600">Create your first blog post above and it will appear here automatically.</Text>
            </Box>
          )}
        </Stack>
      </Box>
    </Stack>
  );
}

