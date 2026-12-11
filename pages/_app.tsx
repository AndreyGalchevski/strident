import type { AppProps } from "next/app";
import { Barlow, Oswald, Share_Tech_Mono } from "next/font/google";
import { ThemeProvider } from "styled-components";
import Footer from "../layout/Footer";
import Navbar from "../layout/Navbar";
import GlobalStyles from "../styled/GlobalStyles";
import theme from "../utils/theme";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
});

const StridentApp = ({ Component, pageProps }: AppProps) => (
  <ThemeProvider theme={theme}>
    <div
      className={`${oswald.variable} ${barlow.variable} ${shareTechMono.variable}`}
    >
      <style jsx global>{`
        :root {
          --font-display: ${oswald.style.fontFamily};
          --font-body: ${barlow.style.fontFamily};
          --font-mono: ${shareTechMono.style.fontFamily};
        }
      `}</style>
      <GlobalStyles />
      <Navbar />
      <main>
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  </ThemeProvider>
);

export default StridentApp;
