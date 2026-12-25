import { useLanguage } from '../context/LanguageContext';
import { useProductLink } from '../context/ProductContext';
import { PRODUCTS, VAULT_SLUG } from '../data/products';
import { ProductPicture } from './ProductPicture';

const SUITES = PRODUCTS.filter((p) => p.inVault);

/** The four Commercial prices added up like a receipt, next to the Vault price. */
export function VaultReceipt() {
  const { t } = useLanguage();
  const link = useProductLink();

  return (
    <div className="receipt">
      <ul>
        {SUITES.map((suite) => (
          <li key={suite.slug}>
            <a {...link(suite.slug)}>
              <ProductPicture image={suite.gallery[0]} alt="" sizes="72px" />
              <span className="flex-1">{suite.name}</span>
              <span className="tabular-nums">${suite.variants?.find((v) => v.id === 'commercial')?.price}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="receipt-total">
        <s>{t.value.separate}</s>
      </p>
      <p className="receipt-vault display">{t.value.vault}</p>
    </div>
  );
}

export function VaultSection() {
  const { t } = useLanguage();
  const link = useProductLink();

  return (
    <section className="section grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14">
      <div>
        <h2 className="section-title">{t.value.title}</h2>
        <p className="section-lead">{t.value.body}</p>
        <a {...link(VAULT_SLUG)} className="button button-primary mt-6">
          {t.value.cta}
        </a>
      </div>
      <VaultReceipt />
    </section>
  );
}
