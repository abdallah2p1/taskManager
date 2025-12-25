import fs from "fs";
import path from "path";

const filesToDelete = [
  "src/components/Sidebar.tsx",
  "src/components/AIChatBox.tsx",
  "src/components/DashboardLayout.tsx",
  "src/components/DashboardLayoutSkeleton.tsx",
  "src/components/ManusDialog.tsx",
  "src/components/Map.tsx",
  "src/components/Navbar.tsx",
  "src/pages/ComponentShowcase.tsx",
  // UI components
  "src/components/ui/accordion.tsx",
  "src/components/ui/alert.tsx",
  "src/components/ui/aspect-ratio.tsx",
  "src/components/ui/avatar.tsx",
  "src/components/ui/badge.tsx",
  "src/components/ui/breadcrumb.tsx",
  "src/components/ui/button-group.tsx",
  "src/components/ui/calendar.tsx",
  "src/components/ui/carousel.tsx",
  "src/components/ui/chart.tsx",
  "src/components/ui/checkbox.tsx",
  "src/components/ui/collapsible.tsx",
  "src/components/ui/command.tsx",
  "src/components/ui/context-menu.tsx",
  "src/components/ui/drawer.tsx",
  "src/components/ui/dropdown-menu.tsx",
  "src/components/ui/empty.tsx",
  "src/components/ui/field.tsx",
  "src/components/ui/form.tsx",
  "src/components/ui/hover-card.tsx",
  "src/components/ui/input-group.tsx",
  "src/components/ui/input-otp.tsx",
  "src/components/ui/item.tsx",
  "src/components/ui/kbd.tsx",
  "src/components/ui/label.tsx",
  "src/components/ui/menubar.tsx",
  "src/components/ui/navigation-menu.tsx",
  "src/components/ui/pagination.tsx",
  "src/components/ui/popover.tsx",
  "src/components/ui/progress.tsx",
  "src/components/ui/radio-group.tsx",
  "src/components/ui/resizable.tsx",
  "src/components/ui/scroll-area.tsx",
  "src/components/ui/separator.tsx",
  "src/components/ui/sheet.tsx",
  "src/components/ui/sidebar.tsx",
  "src/components/ui/skeleton.tsx",
  "src/components/ui/slider.tsx",
  "src/components/ui/spinner.tsx",
  "src/components/ui/switch.tsx",
  "src/components/ui/table.tsx",
  "src/components/ui/tabs.tsx",
  "src/components/ui/toggle-group.tsx",
  "src/components/ui/toggle.tsx",
  // Documentation
  "SIDEBAR_CLOSE_BUTTON.md",
  "SIDEBAR_FIXES.md",
  "TAILWIND_FIX_SUMMARY.md",
  "TROUBLESHOOTING.md",
  "QUICKSTART.md",
  "SETUP_COMPLETE.txt",
  "setup.bat",
];

filesToDelete.forEach(file => {
  const fullPath = path.resolve(process.cwd(), file);
  if (fs.existsSync(fullPath)) {
    try {
      fs.unlinkSync(fullPath);
      console.log(`Successfully deleted: ${file}`);
    } catch (error) {
      console.error(`Error deleting ${file}:`, error.message);
    }
  } else {
    console.log(`File does not exist: ${file}`);
  }
});
