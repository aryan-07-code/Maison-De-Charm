import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <main className="max-w-xl mx-auto w-full px-4 py-16 text-center space-y-4">
      <div className="glass-card rounded-3xl p-8 sm:p-10 space-y-4">
        <Sparkles className="w-7 h-7 text-champagne mx-auto" />
        <h1 className="font-serif text-3xl text-primary font-normal">
          This Relic Has Drifted Beyond the Vault
        </h1>
        <p className="text-sm text-on-surface-variant">
          The page or keepsake you looked for could not be found in our salon.
        </p>
        <Link
          href="/"
          className="inline-flex px-7 py-3 rounded-full bg-primary-container text-on-primary text-xs uppercase tracking-[0.18em] font-medium"
        >
          Return to Maison De Charme ✦
        </Link>
      </div>
    </main>
  );
}
