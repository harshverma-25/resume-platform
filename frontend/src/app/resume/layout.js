export const metadata = {
  title: "Editor | Resume Builder",
  description:
    "Build a clean, ATS-friendly resume with live A4 preview and PDF export.",
};

/**
 * Standalone layout for the /resume route.
 * Skips the global <Layout> (navbar / footer) so the
 * builder occupies the full viewport without any wrapper.
 */
export default function ResumeLayout({ children }) {
  return <>{children}</>;
}
