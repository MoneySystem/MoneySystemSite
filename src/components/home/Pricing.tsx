import { Icon } from "@/components/Icon";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import {
  annualBillingMonths,
  CANCELLATION_POLICY,
  comparisonRows,
  planPrice,
  plans,
  usersPerPlan,
} from "@/content/home";

const slug = (name: string) => name.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

/**
 * Planos com alternância anual/mensal feita só com rádios + :has() (zero JS).
 * Um preço por cartão (Lei de Hick); anual é o padrão.
 */
export function Pricing() {
  const rows = comparisonRows();
  return (
    <div className="pricing-v2">
      <fieldset className="billing-toggle">
        <legend className="visually-hidden">Forma de pagamento</legend>
        <label>
          <input type="radio" name="billing" value="anual" defaultChecked />
          <span>Anual <em>2 meses grátis</em></span>
        </label>
        <label>
          <input type="radio" name="billing" value="mensal" />
          <span>Mensal</span>
        </label>
      </fieldset>

      <p className="pricing-v2__guide">
        <span>Precisa emitir nota fiscal? <strong>Ouro</strong>.</span>{" "}
        <span>Quer a Mony no WhatsApp? <strong>Diamante</strong>.</span>{" "}
        <span>É distribuidora? <strong>Distribuidoras</strong>.</span>
      </p>

      <div className="receipt-grid">
        {plans.map((plan) => (
          <article
            className={`receipt${plan.featured ? " receipt--featured" : ""}`}
            key={plan.name}
            aria-labelledby={`plano-${slug(plan.name)}`}
          >
            <header className="receipt__top">
              <h3 id={`plano-${slug(plan.name)}`}>{plan.name}</h3>
              {plan.badge ? <span className="receipt__badge">{plan.badge}</span> : null}
              {plan.mony ? <span className="receipt__mony"><Icon name="sparkles" size={14} />Inclui Mony</span> : null}
            </header>
            <p className="receipt__description">{plan.description}</p>
            <div className="receipt__price" data-billing="anual">
              <strong>{planPrice.format(plan.monthlyPrice * annualBillingMonths)}</strong>
              <span>/ano</span>
              <small>equivale a {planPrice.format((plan.monthlyPrice * annualBillingMonths) / 12)}/mês</small>
            </div>
            <div className="receipt__price" data-billing="mensal">
              <strong>{planPrice.format(plan.monthlyPrice)}</strong>
              <span>/mês</span>
              <small>sem desconto do anual</small>
            </div>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}><Icon name="check" size={16} />{feature}</li>
              ))}
            </ul>
            <WhatsAppCta
              message={`Olá! Quero conhecer o plano ${plan.name} do MoneySystem e agendar uma reunião sem custo.`}
              className={plan.featured ? "button button--primary button--full" : "button button--secondary button--full"}
              cta={`planos-${slug(plan.name)}`}
            >
              {plan.name === "Distribuidoras" ? "Conversar sobre Distribuidoras" : `Conversar sobre o ${plan.name}`}
            </WhatsAppCta>
          </article>
        ))}
      </div>

      <div className="pricing-v2__notes">
        <p><Icon name="check" size={16} />Teste grátis em qualquer plano, inclusive o mais completo.</p>
        <p><Icon name="check" size={16} />Reunião completa e migração de produtos, clientes e lançamentos sem custo em todos os planos.</p>
        {CANCELLATION_POLICY ? <p><Icon name="shield" size={16} />{CANCELLATION_POLICY}</p> : null}
        <p>
          Precisa de algo próprio?{" "}
          <WhatsAppCta
            message="Olá! Quero conversar sobre um projeto customizado do MoneySystem."
            className="text-link"
            cta="planos-customizado"
          >
            Projeto customizado sob consulta
          </WhatsAppCta>
        </p>
      </div>

      <details className="compare">
        <summary>
          <span>Comparar todos os recursos</span>
          <span className="disclosure-symbol" aria-hidden="true" />
        </summary>
        <div className="compare__scroll">
          <table>
            <caption className="visually-hidden">Recursos incluídos em cada plano</caption>
            <thead>
              <tr>
                <th scope="col">Recurso</th>
                {plans.map((plan) => <th scope="col" key={plan.name}>{plan.name}</th>)}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Usuários</th>
                {usersPerPlan.map((users, index) => (
                  <td key={plans[index].name}>{users.replace(/^Até /, "até ").replace(/ usuários$/i, "").replace(/^Usuários ilimitados$/i, "ilimitados")}</td>
                ))}
              </tr>
              {rows.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  {row.plans.map((included, index) => (
                    <td key={plans[index].name}>
                      {included ? <Icon name="check" size={18} label="Incluído" /> : <span className="compare__no" aria-label="Não incluído">—</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
