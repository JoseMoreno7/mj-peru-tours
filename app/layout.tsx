import type { Metadata } from "next"
import { Playfair_Display, Raleway } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
})

export const metadata: Metadata = {
  title: "MJ Peru Tours",
  description: "Private guided experiences in Lima, Ica and Nazca",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${raleway.variable} font-raleway`}>
        {children}
      </body>
    </html>
  )
}