"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AREAS, BUDGETS, BUY_PURPOSES, ENTRUST_STATUS, FIRST_HOME, HOLD_YEARS,
  HOUSE_AGES, LOAN_HELP, MEET_TYPES, MORTGAGE_STATUS, MUST_HAVES,
  ROOM_COUNTS, SELL_TIMING, TRACKS, URGENCIES, type OpenDay
} from "@/lib/booking";
import { PROFILE } from "@/lib/profile";

type SubmissionResult = { id: string; slotLabel: string; previewFile: string | null };
type Details = Record<string, string | string[]>;

/** 單選題 */
function Choice({
  title, hint, options, value, onChange, optional
}: {
  title: string; hint?: string; optional?: boolean;
  options: readonly { key: string; label: string; hint?: string }[];
  value: string; onChange: (v: string) => void;
}) {
  return (
    <div className="q">
      <p className="q__title">
        {title}
        {optional ? <span className="q__optional">選填</span> : null}
      </p>
      {hint ? <p className="q__hint">{hint}</p> : null}
      <div className="q__opts">
        {options.map((o) => (
          <button
            type="button" key={o.key} className="choice"
            data-active={value === o.key}
            onClick={() => onChange(value === o.key ? "" : o.key)}
          >
            {o.label}
            {o.hint ? <small>{o.hint}</small> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

/** 複選題 */
function MultiChoice({
  title, options, values, onToggle, optional
}: {
  title: string; optional?: boolean;
  options: readonly { key: string; label: string }[];
  values: string[]; onToggle: (v: string) => void;
}) {
  return (
    <div className="q">
      <p className="q__title">
        {title}
        {optional ? <span className="q__optional">選填・可複選</span> : null}
      </p>
      <div className="q__opts">
        {options.map((o) => (
          <button
            type="button" key={o.key} className="choice"
            data-active={values.includes(o.key)}
            onClick={() => onToggle(o.key)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function BookingForm() {
  const [days, setDays] = useState<OpenDay[]>([]);
  const [activeDate, setActiveDate] = useState("");
  const [slotIso, setSlotIso] = useState("");
  const [meetType, setMeetType] = useState("");
  const [track, setTrack] = useState("");
  const [urgency, setUrgency] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [d, setD] = useState<Details>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const set = (k: string) => (v: string) => setD((c) => ({ ...c, [k]: v }));
  const toggle = (k: string) => (v: string) =>
    setD((c) => {
      const cur = Array.isArray(c[k]) ? (c[k] as string[]) : [];
      return { ...c, [k]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] };
    });
  const val = (k: string) => (typeof d[k] === "string" ? (d[k] as string) : "");
  const arr = (k: string) => (Array.isArray(d[k]) ? (d[k] as string[]) : []);

  async function loadSlots() {
    setLoading(true);
    try {
      const response = await fetch("/api/appointment/slots", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "無法讀取時段");
      const nextDays = Array.isArray(payload.days) ? payload.days : [];
      setDays(nextDays);
      setActiveDate((c) => c || nextDays[0]?.date || "");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "無法讀取時段");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadSlots(); }, []);

  const activeDay = useMemo(() => days.find((day) => day.date === activeDate), [activeDate, days]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!track) return setError("請先選擇你想處理的事情。");
    if (!slotIso) return setError("請選一個方便的時段。");
    if (!meetType) return setError("請選擇聯絡方式。");
    if (!name.trim()) return setError("請留下稱呼，我才知道怎麼稱呼你。");
    if (!phone.trim()) return setError("請留下電話，這是我聯絡你的方式。");

    setSubmitting(true);
    try {
      const response = await fetch("/api/appointment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slotIso, meetType, intent: [track], urgency: urgency || "explore",
          name, phone, email, note, details: d
        })
      });
      const payload = await response.json();
      if (!response.ok) {
        if (response.status === 409) { setSlotIso(""); await loadSlots(); }
        throw new Error(payload.error || "預約未完成，請稍後重試。");
      }
      setResult(payload);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "預約未完成，請稍後重試。");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <main className="booking-shell">
        <div className="page-heading">
          <Link href="/">回官網</Link>
          <h1>預約完成，謝謝你</h1>
        </div>
        <div className="form-success">
          <strong>已為你保留：</strong><br />{result.slotLabel}
        </div>
        <div className="after-note">
          <p>我會在<b>服務時間內主動與你聯繫</b>（09:00–21:00）。</p>
          <p>如果臨時有變動，或你想先問點什麼，隨時打給我或加 LINE 都可以。</p>
        </div>
        <div className="choice-row">
          <a className="button" href={PROFILE.social.line} target="_blank" rel="noreferrer">加 LINE 找我</a>
          <a className="button-secondary" href={`tel:+886${PROFILE.phoneRaw.slice(1)}`}>{PROFILE.phone}</a>
        </div>
      </main>
    );
  }

  const isBuy = track === "buy";
  const isSell = track === "sell";

  return (
    <main className="booking-shell">
      <div className="page-heading">
        <Link href="/">回官網</Link>
        <h1>預約諮詢</h1>
        <p>
          填完大約一分鐘。<b>第一次諮詢不收費、不綁約，也不會有後續推銷。</b>
          <br />只有稱呼和電話是必填，其他不想填都可以跳過。
        </p>
      </div>

      <form onSubmit={submit}>
        {/* 1. 分流 */}
        <section className="booking-section">
          <div className="section-heading">
            <span className="section-number">1</span>
            <h2>你想處理什麼？</h2>
          </div>
          <div className="meet-grid">
            {TRACKS.map((o) => (
              <button
                type="button" key={o.key} className="meet-choice"
                data-active={track === o.key}
                onClick={() => { setTrack(o.key); setD({}); }}
              >
                <strong>{o.label}</strong><span>{o.hint}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 2. 依身分問不同的事 */}
        {isBuy ? (
          <section className="booking-section">
            <div className="section-heading">
              <span className="section-number">2</span>
              <h2>想找什麼樣的房子</h2>
              <small>知道越多，我準備的物件越準</small>
            </div>
            <Choice title="買來做什麼？" options={BUY_PURPOSES} value={val("purpose")} onChange={set("purpose")} optional />
            <Choice title="是第一次買房嗎？" hint="第一次買房可能適用新青安貸款，條件差很多。" options={FIRST_HOME} value={val("firstHome")} onChange={set("firstHome")} optional />
            <Choice title="總價大概抓多少？" hint="給個範圍就好，之後可以再調整。" options={BUDGETS} value={val("budget")} onChange={set("budget")} optional />
            <MultiChoice title="想看哪些區域？" options={AREAS.map((a) => ({ key: a, label: a }))} values={arr("areas")} onToggle={toggle("areas")} optional />
            <Choice title="需要幾房？" options={ROOM_COUNTS} value={val("rooms")} onChange={set("rooms")} optional />
            <Choice title="屋齡有偏好嗎？" options={HOUSE_AGES} value={val("houseAge")} onChange={set("houseAge")} optional />
            <MultiChoice title="有什麼一定要有的條件？" options={MUST_HAVES} values={arr("mustHaves")} onToggle={toggle("mustHaves")} optional />
            <Choice title="貸款的部分需要我幫忙評估嗎？" options={LOAN_HELP} value={val("loan")} onChange={set("loan")} optional />
          </section>
        ) : null}

        {isSell ? (
          <section className="booking-section">
            <div className="section-heading">
              <span className="section-number">2</span>
              <h2>你的房子</h2>
              <small>這幾題會影響估價與稅務試算</small>
            </div>
            <div className="field">
              <label htmlFor="addr">房子在哪裡？<span className="q__optional">選填</span></label>
              <input id="addr" placeholder="社區名稱或路段即可，不用完整地址"
                value={val("address")} onChange={(e) => set("address")(e.target.value)} />
            </div>
            <div className="field-grid">
              <div className="field">
                <label htmlFor="ping">權狀坪數<span className="q__optional">選填</span></label>
                <input id="ping" inputMode="decimal" placeholder="例如 38"
                  value={val("ping")} onChange={(e) => set("ping")(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="layout">格局<span className="q__optional">選填</span></label>
                <input id="layout" placeholder="例如 3房2廳2衛"
                  value={val("layout")} onChange={(e) => set("layout")(e.target.value)} />
              </div>
            </div>
            <Choice title="持有多久了？" hint="這題最重要。持有年限直接決定房地合一稅要繳多少，差距可能上百萬。" options={HOLD_YEARS} value={val("holdYears")} onChange={set("holdYears")} optional />
            <Choice title="目前還有貸款嗎？" options={MORTGAGE_STATUS} value={val("mortgage")} onChange={set("mortgage")} optional />
            <Choice title="希望什麼時候賣掉？" options={SELL_TIMING} value={val("sellTiming")} onChange={set("sellTiming")} optional />
            <Choice title="現在有委託其他仲介嗎？" hint="據實回答就好，有委託我也可以先幫你看行情。" options={ENTRUST_STATUS} value={val("entrust")} onChange={set("entrust")} optional />
            <div className="field">
              <label htmlFor="expect">心裡的期望價<span className="q__optional">選填</span></label>
              <input id="expect" placeholder="例如 1500 萬，或寫「想先聽聽行情」"
                value={val("expectPrice")} onChange={(e) => set("expectPrice")(e.target.value)} />
            </div>
          </section>
        ) : null}

        {track === "ask" ? (
          <section className="booking-section">
            <div className="section-heading">
              <span className="section-number">2</span>
              <h2>想了解什麼？</h2>
              <small>沒有要馬上買賣也沒關係</small>
            </div>
            <MultiChoice
              title="哪些事情你比較想知道？"
              options={[
                { key: "price", label: "某一區現在的行情" },
                { key: "tax", label: "賣掉要繳多少稅" },
                { key: "loan", label: "我貸得到多少" },
                { key: "timing", label: "現在該進場還是等" },
                { key: "asset", label: "手上房子該續抱還是換" },
                { key: "presale", label: "預售屋值不值得買" }
              ]}
              values={arr("topics")} onToggle={toggle("topics")} optional
            />
            <MultiChoice title="有特別關注的區域嗎？" options={AREAS.map((a) => ({ key: a, label: a }))} values={arr("areas")} onToggle={toggle("areas")} optional />
          </section>
        ) : null}

        {/* 3. 時間 */}
        <section className="booking-section">
          <div className="section-heading">
            <span className="section-number">3</span>
            <h2>什麼時候方便聊？</h2>
            <small>台灣時間，例假日也可以</small>
          </div>
          {loading ? <div className="loading-line">正在整理可預約時段…</div> : null}
          {!loading && days.length === 0 ? <div className="loading-line">目前沒有可預約時段，請直接打給我。</div> : null}
          {days.length ? (
            <>
              <div className="choice-row date-row">
                {days.map((day) => (
                  <button className="choice" data-active={activeDate === day.date} key={day.date}
                    onClick={() => { setActiveDate(day.date); setSlotIso(""); }} type="button">
                    {day.label}
                  </button>
                ))}
              </div>
              <div className="slot-grid">
                {activeDay?.slots.map((slot) => (
                  <button className="choice" data-active={slotIso === slot.iso} key={slot.iso}
                    onClick={() => setSlotIso(slot.iso)} type="button">
                    {slot.label}
                  </button>
                ))}
              </div>
            </>
          ) : null}
          <Choice title="大概多久內想有結果？" options={URGENCIES} value={urgency} onChange={setUrgency} optional />
        </section>

        {/* 4. 聯絡方式 */}
        <section className="booking-section">
          <div className="section-heading">
            <span className="section-number">4</span>
            <h2>怎麼聯絡你</h2>
          </div>
          <div className="meet-grid">
            {MEET_TYPES.map((o) => (
              <button type="button" key={o.key} className="meet-choice"
                data-active={meetType === o.key} onClick={() => setMeetType(o.key)}>
                <strong>{o.label}</strong><span>{o.description}</span>
              </button>
            ))}
          </div>
          <div className="field-grid">
            <div className="field">
              <label htmlFor="name">怎麼稱呼你 <b className="req">必填</b></label>
              <input id="name" value={name} onChange={(e) => setName(e.target.value)}
                placeholder="陳先生 / 林小姐" autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="phone">聯絡電話 <b className="req">必填</b></label>
              <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)}
                placeholder="09XX-XXX-XXX" inputMode="tel" autoComplete="tel" />
            </div>
            <div className="field full">
              <label htmlFor="email">Email<span className="q__optional">選填</span></label>
              <input id="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="要收書面資料再填就好" inputMode="email" autoComplete="email" />
            </div>
            <div className="field full">
              <label htmlFor="note">還有什麼想先讓我知道的？<span className="q__optional">選填</span></label>
              <textarea id="note" rows={3} value={note} onChange={(e) => setNote(e.target.value)}
                placeholder="任何顧慮、時間限制、或想問的問題都可以寫在這裡" />
            </div>
          </div>
        </section>

        {error ? <div className="form-error" role="alert">{error}</div> : null}

        <button className="button booking-submit" disabled={submitting} type="submit">
          {submitting ? "送出中…" : "送出預約"}
        </button>

        <p className="privacy-note">
          你填的資料只用於這次諮詢聯繫，不會提供給第三方，也不會拿來群發廣告。
          不想留資料的話，直接加 LINE（ID：{PROFILE.social.lineId}）問我也可以。
        </p>
      </form>
    </main>
  );
}
