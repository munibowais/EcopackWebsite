/** Re-mounts on every navigation inside the portal, so each page plays its entrance animation. */
export default function PanelTemplate({ children }: { children: React.ReactNode }) {
  return <div className="ad-page">{children}</div>;
}
