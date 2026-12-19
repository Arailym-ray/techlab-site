import '../globals.css';
export const metadata = { title: 'TECHLAB — админ-панель', robots: { index: false, follow: false } };
export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><head><link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@700&family=Manrope:wght@400;600;700&display=swap" rel="stylesheet" /></head><body className="min-h-screen">{children}</body></html>;
}
