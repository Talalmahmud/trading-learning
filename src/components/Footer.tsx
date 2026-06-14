import Link from "next/link";
import { TrendingUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/50 bg-muted/30 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <TrendingUp className="h-4 w-4" />
              </span>
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                ForexMaster
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your comprehensive platform for learning forex trading — from the basics to advanced strategies.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-sm">Learning</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/courses" className="hover:text-foreground transition-colors">Courses</Link></li>
              <li><Link href="/glossary" className="hover:text-foreground transition-colors">Glossary</Link></li>
              <li><Link href="/quiz" className="hover:text-foreground transition-colors">Quizzes</Link></li>
              <li><Link href="/dashboard" className="hover:text-foreground transition-colors">My Progress</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-sm">Disclaimer</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              This website is for educational purposes only. Forex trading involves significant risk of loss.
              Past performance is not indicative of future results. Never trade with money you cannot afford to lose.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border/50 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} ForexMaster. Educational content only — not financial advice.
        </div>
      </div>
    </footer>
  );
}
