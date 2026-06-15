"use client";

import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border/50 bg-muted/30 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <TrendingUp className="h-4 w-4" />
              </span>
              <span className="bg-linear-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                ForexMaster
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">{t("footer_desc")}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-sm">{t("footer_learning")}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/courses"    className="hover:text-foreground transition-colors">{t("nav_courses")}</Link></li>
              <li><Link href="/glossary"   className="hover:text-foreground transition-colors">{t("nav_glossary")}</Link></li>
              <li><Link href="/quiz"       className="hover:text-foreground transition-colors">{t("nav_quiz")}</Link></li>
              <li><Link href="/calculator" className="hover:text-foreground transition-colors">{t("nav_calculator")}</Link></li>
              <li><Link href="/dashboard"  className="hover:text-foreground transition-colors">{t("nav_dashboard")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-sm">{t("footer_disclaimer_title")}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{t("footer_disclaimer")}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-border/50 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} ForexMaster. {t("footer_copy")}
        </div>
      </div>
    </footer>
  );
}
