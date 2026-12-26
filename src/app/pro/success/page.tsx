import { Suspense } from "react";
import SuccessContent from "./success-content";

export default function SuccessPage() {
    return (
        <Suspense
            fallback={
                <main className="container mx-auto px-4 py-8 md:py-16 max-w-4xl h-screen">
                    <p className="text-center text-muted-foreground">
                        Loading subscription details...
                    </p>
                </main>
            }
        >
            <SuccessContent />
        </Suspense>
    );
}
