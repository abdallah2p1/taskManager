const fs = require("fs");
const path = require("path");

const files = [
  "src/components/Sidebar.tsx",
  "src/components/AIChatBox.tsx",
  "src/components/DashboardLayout.tsx",
  "src/components/DashboardLayoutSkeleton.tsx",
  "src/components/ManusDialog.tsx",
  "src/components/Map.tsx",
  "src/components/Navbar.tsx",
  "src/pages/ComponentShowcase.tsx",
  "QUICKSTART.md",
  "TROUBLESHOOTING.md",
  "SETUP_COMPLETE.txt",
  "SIDEBAR_FIXES.md",
  "TAILWIND_FIX_SUMMARY.md",
  "setup.bat",
  "cleanup.mjs",
  "cleanup.bat",
];

files.forEach(f => {
  try {
    if (fs.existsSync(f)) {
      fs.unlinkSync(f);
      console.log("OK " + f);
    }
  } catch (e) {}
});
