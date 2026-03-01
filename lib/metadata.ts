import { Metadata } from "next";

export const baseMetadata: Metadata = {
    metadataBase: new URL("https://quickcv.netlify.app"),
    title: {
        default: "Quick CV | Resume Builder Prototype",
        template: "%s | Quick CV",
    },
    description:
        "Quick CV is a customizable, modern resume builder that helps users craft professional resumes with ease. Currently in prototype phase.",
    keywords: [
        "resume builder",
        "cv generator",
        "quick cv",
        "modern resume template",
        "customizable cv",
        "nextjs resume app",
    ],
    authors: [{ name: "Abhijit Rajput" }],
    creator: "Abhijit Rajput",
    publisher: "Quick CV",

    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://quickcv.netlify.app",
        title: "Quick CV — Build Quickly",
        description:
            "Create beautiful, customizable resumes with Quick CV. Currently under development as a prototype.",
        siteName: "Quick CV",
        images: [
            {
                url: "/brand/quickcv-preview.png",
                width: 1280,
                height: 720,
                alt: "Quick CV - Resume Builder UI Preview",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Quick CV — Build Quickly",
        description:
            "Create beautiful, customizable resumes with Quick CV. Currently under development as a prototype.",
        creator: "@abhijit_rajput",
        images: ["/brand/quickcv-preview.png"],
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },

    verification: {
        google: "your-google-site-verification-code",
    },

    alternates: {
        canonical: "https://quickcv.netlify.app",
    },

    icons: {
        icon: [
            { url: "/brand/favicon.png" },
            { url: "/brand/favicon.png", sizes: "180x180", type: "image/png" },
        ],
        apple: [{ url: "/brand/favicon.png" }],
    },

    other: {
        "msapplication-TileColor": "#ffffff",
        "theme-color": "#ffffff",
    },
};

// Optional: JSON-LD structured data
export const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Quick CV",
    url: "https://quickcv.netlify.app",
    description:
        "Customizable and modern resume builder built with React and Redux Toolkit. Currently a prototype project.",
    applicationCategory: "Productivity",
    operatingSystem: "All",
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
    },
};
