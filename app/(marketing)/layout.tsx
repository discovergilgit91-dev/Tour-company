import Header from "@/components/Header";
import Footer from "@/components/Footer";

// The header menus hide tours that have finished, based on today's date, so
// pre-rendered pages are rebuilt hourly instead of staying as they were on
// the day of the last deploy.
export const revalidate = 3600;

export default function MarketingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
