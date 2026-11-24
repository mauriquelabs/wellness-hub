import { PageIntro } from "@/components/catalogue/PageIntro";
import { PageShell } from "@/components/layout/PageShell";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { listPlans } from "@/lib/api/catalogue";
import { formatPrice } from "@/lib/format";
import styles from "@/components/catalogue/catalogue.module.css";

export const metadata = { title: stubs.pass.title };

export default async function PassPage() {
  const result = await listPlans();

  if (result.status === "unavailable") {
    return <StubPage title={stubs.pass.title} lede={stubs.pass.lede} />;
  }

  return (
    <main>
      <PageShell>
        <PageIntro title={stubs.pass.title} lede={stubs.pass.lede} />
        {result.data.length === 0 ? (
          <p className={styles.empty}>No membership plans are published yet.</p>
        ) : (
          <div className={styles.grid}>
            {result.data.map((plan) => (
              <article className={styles.card} key={plan.id}>
                <p className={styles.eyebrow}>Yearly membership</p>
                <h2 className={styles.title}>{plan.name}</h2>
                <p className={styles.price}>
                  {formatPrice(plan.price_cents, plan.currency)}
                </p>
                <ul className={styles.benefits}>
                  {plan.benefit_copy.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </PageShell>
    </main>
  );
}
