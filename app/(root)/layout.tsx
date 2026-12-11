"use client";

import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navigation/navigation-bar";
import { Suspense, type ReactNode } from "react";
import Loading from "../loader";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <Suspense fallback={<Loading />}>
            <div>
                <Navbar />
                {children}
                <Footer />
            </div>
        </Suspense>
    );
}
