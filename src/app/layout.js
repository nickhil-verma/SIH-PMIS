import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Initialize Geist fonts (assuming they are set up correctly in your environment)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// --- SEO Metadata Configuration ---
export const metadata = {
  // Primary, keyword-rich title for search results
  title: "PM Internship Portal | Ministry of Corporate Affairs (MCA)",
  
  // Informative description that incorporates program details and key functionalities
  description: "Official portal for the PM Internship program under the Ministry of Corporate Affairs (MCA), Government of India. Register to participate, check eligibility, and link your Aadhaar for smooth Direct Benefit Transfer (DBT) financial assistance.",
  
  // Set the favicon using the provided URL
  icons: {
    icon: 'https://pminternship.mca.gov.in/assets/img/MCA.svg',
  },

  // Add keywords to help search engines understand the content
  keywords: ['PMIS', 'PM Internship', 'MCA', 'Ministry of Corporate Affairs', 'Government of India', 'DBT', 'Aadhaar Link'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
