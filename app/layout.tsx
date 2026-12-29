import './globals.css';

export const metadata = {
  title: 'SME Ops RO',
  description: 'Simple operations tool for Romanian SMEs',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
