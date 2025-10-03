import { Archivo, Inter } from "next/font/google";

export const fontInter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const fontArchivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});
