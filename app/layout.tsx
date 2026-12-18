import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Suspense } from "react";
import fetchSettings from "@/lib/api/fetchSettings";

// export const metadata: Metadata = {
//   title: "SUNRISE",
//   description: "",
// };

export const generateMetadata = async ():Promise<Metadata> => {
  const settings = await fetchSettings()

return{
  title:settings.siteName,
  description:settings.siteDescription
}

}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
    >
      <body className="min-h-full flex flex-col">
        <Suspense>
          <Header />
            {children}
          <Footer />
        </Suspense>
        </body>
    </html>
  );
}
