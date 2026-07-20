import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import { themeInitScript } from "@/components/theme";
import "./globals.css";

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
	display: "swap",
});

export const metadata: Metadata = {
	metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://github.com/shabirkhan-dev/humanity-one"),
	title: {
		default: "Humanity One",
		template: "%s | Humanity One",
	},
	description: "STEM intelligence platform for coding, mathematics, and science — future domain-trained LLM for deep STEM learning.",
	keywords: ["humanity-one", "stem", "coding", "mathematics", "science", "llm", "education", "learning", "edtech", "ai-tutor", "nextjs", "expo"],
	applicationName: "Humanity One",
	creator: "Humanity One",
	openGraph: {
		type: "website",
		locale: "en_US",
		siteName: "Humanity One",
		title: "Humanity One — STEM intelligence",
		description: "STEM intelligence platform for coding, mathematics, and science — future domain-trained LLM for deep STEM learning.",
	},
	twitter: {
		card: "summary_large_image",
		title: "Humanity One — STEM intelligence",
		description: "STEM intelligence platform for coding, mathematics, and science — future domain-trained LLM for deep STEM learning.",
	},
	robots: { index: true, follow: true },
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={inter.variable} suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: static FOUC bootstrap, not user input */}
				<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
			</head>
			<body className="font-sans antialiased" suppressHydrationWarning>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
