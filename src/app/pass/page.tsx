import { Suspense } from "react";
import { connection } from "next/server";
import { CatalogueEmpty, CataloguePage } from "@/components/catalogue/CataloguePage";
import catalogue from "@/components/catalogue/CataloguePage.module.css";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { listPlans } from "@/lib/api/catalogue";
import { formatEuroFromCents } from "@/lib/format";

export const metadata = { title: stubs.pass.title };

export default function PassPage() {
  return (
    <Suspense fallback={<StubPage title={stubs.pass.title} lede={stubs.pass.lede} />}>
      <PassResults />
    </Suspense>
  );
}

export async function PassResults() {
  await connection();
  const plans = await listPlans();

  if (!plans) {
    return <StubPage title={stubs.pass.title} lede={stubs.pass.lede} />;
  }

  return (
    <CataloguePage title={stubs.pass.title} lede={stubs.pass.lede}>
      {plans.length === 0 ? (
        <CatalogueEmpty>No membership plans are published yet.</CatalogueEmpty>
      ) : (
        <div className={catalogue.stack}>
          {plans.map((plan) => (
            <article className={catalogue.card} key={plan.id}>
              <h2 className={catalogue.cardTitle}>{plan.name}</h2>
              <p className={catalogue.price}>
                {formatEuroFromCents(plan.price_cents)} / {plan.interval}
              </p>
              <ul className={catalogue.benefits}>
                {plan.benefit_copy.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </CataloguePage>
  );
}
