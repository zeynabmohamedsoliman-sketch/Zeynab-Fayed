export default function ArabicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div dir="rtl" lang="ar" className="min-h-screen">
      {children}
    </div>
  );
}
