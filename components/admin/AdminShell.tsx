import { Box, type BoxProps } from "@chakra-ui/react";
import type { ReactNode } from "react";
import AdminTabs from "./AdminTabs";

type AdminShellProps = BoxProps & {
  activeTab: "freeSessions" | "cohorts" | "blogs";
  onTabChange: (tab: "freeSessions" | "cohorts" | "blogs") => void;
  children: ReactNode;
};

export default function AdminShell({ activeTab, onTabChange, children, ...props }: AdminShellProps) {
  return (
    <Box className="admin-shell" {...props}>
      <AdminTabs activeTab={activeTab} onChange={onTabChange} />
      {children}
    </Box>
  );
}
