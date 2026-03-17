import "./globals.css"
import Footer from "./components/Footer"

export const metadata = {
  title: "Shulyn Technologies",
  description: "IT Company Website"
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
      <Footer />
    </html>
  )
}
