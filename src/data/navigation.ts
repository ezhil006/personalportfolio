/** Navigation items for the floating navbar — matches Stitch design spec */
export const navItems = [
  { label: "Home", href: "#home", icon: "Home" },
  { label: "About", href: "#about", icon: "User" },
  { label: "Skills", href: "#expertise", icon: "Code2" },
  { label: "Projects", href: "#projects", icon: "FolderOpen" },
  { label: "Experience", href: "#experience", icon: "Briefcase" },
  { label: "Contact", href: "#contact", icon: "Mail" },
] as const;

export type NavItem = (typeof navItems)[number];
