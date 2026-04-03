type AdminTabKey = "freeSessions" | "cohorts" | "blogs";

type AdminTabsProps = {
  activeTab: AdminTabKey;
  onChange: (tab: AdminTabKey) => void;
};

export default function AdminTabs({ activeTab, onChange }: AdminTabsProps) {
  return (
    <div className="admin-tabs">
      <button
        type="button"
        className={`admin-tab ${activeTab === "freeSessions" ? "is-active" : ""}`}
        onClick={() => onChange("freeSessions")}
      >
        Free Session
      </button>
      <button
        type="button"
        className={`admin-tab ${activeTab === "cohorts" ? "is-active" : ""}`}
        onClick={() => onChange("cohorts")}
      >
        Paid Cohort
      </button>
      <button
        type="button"
        className={`admin-tab ${activeTab === "blogs" ? "is-active" : ""}`}
        onClick={() => onChange("blogs")}
      >
        Blog Post
      </button>
    </div>
  );
}
