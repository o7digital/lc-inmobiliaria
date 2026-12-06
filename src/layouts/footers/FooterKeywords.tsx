import { CmsText } from "@/components/studio/SiteContent";
import { footerKeywords } from "@/lib/seo/footerKeywords";
import type { SiteLocale } from "@/types/siteLocale";
import styles from "./footerKeywords.module.css";

export default function FooterKeywords({ locale }: { locale: SiteLocale }) {
  const copy = footerKeywords[locale];
  return <section className={styles.keywords} aria-label={copy.label} data-lc-footer-keywords={locale}>
    {(["local", "regions", "services"] as const).map(group => <p className={styles.row} key={group}>
      <CmsText contentKey={`footer.keywords.${group}`}>{copy[group].join(" · ")}</CmsText>
    </p>)}
  </section>;
}
