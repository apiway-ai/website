import { card, cardGrid, panelTitle, StatusPill, tableWrap, td, th, tr, btnRow, type StatusTone } from "@/apiway-kit/design-system";
import { Shell } from "@/components/Shell";
import { changeRequestStatus } from "@/lib/site-core/admin-actions";
import { publishChecks } from "@/lib/site-core/checks";
import { contentShare } from "@/lib/site-core/content";
import { formatDate } from "@/lib/site-core/locale";
import { listRequests, type SiteRequest } from "@/lib/site-core/requests";
import { site } from "@/lib/site-core/site";
import { makeT } from "@/lib/i18n";
import { viewer } from "@/lib/viewer";

const t = makeT({
  ru: {
    "Website requests": "Заявки с сайта",
    "No requests yet — they appear here the moment someone sends the form.": "Заявок пока нет — они появятся здесь, как только кто-то отправит форму.",
    Date: "Дата",
    Name: "Имя",
    Contact: "Контакт",
    Message: "Сообщение",
    Page: "Страница",
    Source: "Источник",
    Status: "Статус",
    New: "Новая",
    "In work": "В работе",
    Done: "Готово",
    "Site check": "Проверка сайта",
    "Own content": "Свой контент",
    "Ready to publish": "Можно публиковать",
    "Before publishing": "До публикации",
    Warnings: "Предупреждения",
    yours: "ваше",
    "rewritten by AI": "переписано ИИ",
    "written by AI": "написано ИИ",
    generated: "сгенерировано",
    "Only the owner of the site sees its requests. Open it from Apiway (App Factory → the site → Preview).":
      "Заявки видит только владелец сайта. Откройте его из Apiway (App Factory → сайт → Превью).",
  },
});

const STATUS: Record<SiteRequest["status"], { label: string; tone: StatusTone }> = {
  new: { label: "New", tone: "info" },
  "in-work": { label: "In work", tone: "warn" },
  done: { label: "Done", tone: "ok" },
};
const BADGE: Record<string, string> = { own: "yours", rewritten: "rewritten by AI", ai: "written by AI", generated: "generated" };

export default async function AdminPage() {
  const who = await viewer();
  const owner = process.env.APIWAY_OWNER_ID;
  if (process.env.APIWAY_ENV && (!who || (owner && who.id !== owner))) {
    return (
      <Shell active="requests">
        <section className={card}>
          <p className="text-[13px]">{t("Only the owner of the site sees its requests. Open it from Apiway (App Factory → the site → Preview).")}</p>
        </section>
      </Shell>
    );
  }
  const { config, loc } = site();
  const [requests, check] = [await listRequests(), publishChecks(config)];
  const share = contentShare(config);
  return (
    <Shell active="requests">
      <h1 className="text-xl font-semibold text-app-foreground lg:sr-only">{t("Website requests")}</h1>
      <div className="grid gap-4">
        {requests.length ? (
          <div className={tableWrap}>
            <table className="w-full">
              <thead>
                <tr>
                  <th className={th}>{t("Date")}</th>
                  <th className={th}>{t("Name")}</th>
                  <th className={th}>{t("Contact")}</th>
                  <th className={th + " hidden md:table-cell"}>{t("Message")}</th>
                  <th className={th + " hidden lg:table-cell"}>{t("Page")}</th>
                  <th className={th + " hidden lg:table-cell"}>{t("Source")}</th>
                  <th className={th}>{t("Status")}</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r.id} className={tr}>
                    <td className={td + " whitespace-nowrap"}>{formatDate(r.created_at, loc, "short")}</td>
                    <td className={td}>{r.name || "—"}</td>
                    <td className={td}>
                      {r.phone ? <a href={`tel:${r.phone}`} className="block hover:underline">{r.phone}</a> : null}
                      {r.email ? <a href={`mailto:${r.email}`} className="block hover:underline">{r.email}</a> : null}
                    </td>
                    <td className={td + " hidden max-w-[280px] md:table-cell"}>{r.message}</td>
                    <td className={td + " hidden lg:table-cell"}>{r.page}</td>
                    <td className={td + " hidden lg:table-cell"}>{[r.source.utm_source, r.source.utm_campaign].filter(Boolean).join(" / ") || r.source.referrer || "—"}</td>
                    <td className={td}>
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusPill tone={STATUS[r.status].tone} size="row">{t(STATUS[r.status].label)}</StatusPill>
                        {(["new", "in-work", "done"] as const).filter((s) => s !== r.status).map((s) => (
                          <form key={s} action={changeRequestStatus}>
                            <input type="hidden" name="id" value={r.id} />
                            <input type="hidden" name="status" value={s} />
                            <button type="submit" className={btnRow}>{t(STATUS[s].label)}</button>
                          </form>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <section className={card}>
            <h2 className={panelTitle}>{t("Website requests")}</h2>
            <p className="mt-2 text-[13px] text-app-ink-muted">{t("No requests yet — they appear here the moment someone sends the form.")}</p>
          </section>
        )}
        <div className={cardGrid}>
          <section className={card}>
            <h2 className={panelTitle}>
              {t("Own content")}: {share.percent}%
            </h2>
            <ul className="mt-3 grid gap-2 text-[12px]">
              {share.sections.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-2">
                  <span>{s.id}</span>
                  <StatusPill tone={s.badge === "own" ? "ok" : s.badge === "rewritten" ? "info" : "warn"} size="row">{t(BADGE[s.badge])}</StatusPill>
                </li>
              ))}
            </ul>
          </section>
          <section className={card}>
            <h2 className={panelTitle}>{check.ok ? t("Ready to publish") : t("Before publishing")}</h2>
            <ul className="mt-3 grid gap-2 text-[12px]">
              {check.blocking.map((i, n) => (
                <li key={n} className="flex gap-2"><StatusPill tone="danger" size="row">!</StatusPill><span>{i.message} <span className="text-app-ink-soft">({i.path})</span></span></li>
              ))}
            </ul>
            {check.warnings.length ? (
              <>
                <h3 className="mt-4 text-[12px] text-app-ink-muted">{t("Warnings")}</h3>
                <ul className="mt-2 grid gap-2 text-[12px]">
                  {check.warnings.map((i, n) => (
                    <li key={n} className="flex gap-2"><StatusPill tone="warn" size="row">·</StatusPill><span>{i.message}</span></li>
                  ))}
                </ul>
              </>
            ) : null}
          </section>
        </div>
      </div>
    </Shell>
  );
}
