import { FileSignature, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-8 px-6">
      <header className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Engineered Demand
        </span>
        <h1 className="text-4xl">Client Portal</h1>
        <p className="text-muted-foreground">
          Open your engagement link to sign proposals and review direct-mail
          mockups. Access is granted per-engagement via a secure link.
        </p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          to="/proposal/demo"
          className="flex items-center gap-3 rounded border border-border bg-card p-4 transition-colors hover:border-primary"
        >
          <FileSignature className="size-5 text-primary" />
          <span>Sign a proposal</span>
        </Link>
        <Link
          to="/proposal/demo/mockups"
          className="flex items-center gap-3 rounded border border-border bg-card p-4 transition-colors hover:border-primary"
        >
          <Mail className="size-5 text-primary" />
          <span>Review mail mockups</span>
        </Link>
      </div>
    </div>
  );
}
