import { Toaster } from "sonner";

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            <main className="grow container mx-auto px-4 py-16">Home page</main>
            <Toaster />
        </div>
    );
}
