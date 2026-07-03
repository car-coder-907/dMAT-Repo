import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/components/AuthProvider";

export const metadata = {
  title: "dMAT Prep Hub | Structured dMAT preparation",
  description: "Independent dMAT preparation platform with course modules, lesson videos, quizzes, login, dashboard, and Stripe-ready checkout."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
