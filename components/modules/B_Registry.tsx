'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, Filter, CheckCircle2, XCircle, FileText, Clock3,
  BookMarked, Inbox, FilePlus2, Sparkles, ArrowRight,
} from 'lucide-react';
import { ModuleHero } from '@/components/sections/ModuleHero';
import { Tabs, TabPanel, useTabs } from '@/components/ui/Tabs';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Dialog } from '@/components/ui/Dialog';
import { StatusPill } from '@/components/ui/StatusPill';
import { ProgressBar } from '@/components/ui/Progress';
import { MEASURES, MEASURE_TYPES, MEASURE_INDUSTRIES } from '@/lib/data/measures';
import { B_ApplyOnceWizard } from './B_ApplyOnceWizard';
import { cn } from '@/lib/cn';
import type { Measure } from '@/lib/types';

export function B_Registry() {
  const [tab, setTab] = useTabs('catalog');
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterIndustry, setFilterIndustry] = useState<string>('all');
  const [selected, setSelected] = useState<Measure | null>(null);
  const [wizardMeasure, setWizardMeasure] = useState<Measure | null>(null);

  const filtered = MEASURES.filter((m) => {
    if (filterType !== 'all' && m.type !== filterType) return false;
    if (filterIndustry !== 'all' && m.industry !== filterIndustry && m.industry !== 'all') return false;
    if (query.trim() && !m.titleKey.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <>
      <ModuleHero
        letter="б"
        title="Единый реестр мер поддержки"
        subtitle="885 инструментов в 4 реестрах (субсидии, кредиты, налоговые и таможенные льготы). Персональный фильтр по вашему бизнесу. Мастер «Подай один раз» с автозаполнением из государственных реестров."
        phase="Фаза 1 · до 01.07.2026"
      />

      <section className="container-wide py-10 md:py-12">
        <Tabs
          items={[
            { id: 'catalog', label: 'Каталог мер', icon: <BookMarked className="h-4 w-4" /> },
            { id: 'my',      label: 'Мои заявки',  icon: <Inbox className="h-4 w-4" /> },
            { id: 'wizard',  label: 'Подай один раз', icon: <FilePlus2 className="h-4 w-4" /> },
          ]}
          value={tab}
          onChange={setTab}
        />

        {/* ───── Catalog ───── */}
        <TabPanel active={tab === 'catalog'}>
          <div className="grid md:grid-cols-[300px_1fr] gap-6">
            {/* Filters sidebar */}
            <aside className="space-y-4">
              <Card padding="md" className="sticky top-32">
                <div className="flex items-center gap-2 mb-4">
                  <Filter className="h-4 w-4 text-gold" />
                  <div className="font-serif font-semibold">Фильтры</div>
                </div>
                <div className="space-y-3">
                  <Input
                    label="Поиск"
                    leftIcon={<Search className="h-4 w-4" />}
                    placeholder="Субсидия, кредит…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <Select
                    label="Тип поддержки"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    options={[
                      { value: 'all', label: 'Все типы' },
                      { value: 'subsidy', label: 'Субсидии' },
                      { value: 'loan', label: 'Льготные кредиты' },
                      { value: 'benefit', label: 'Налоговые льготы' },
                      { value: 'grant', label: 'Гранты' },
                    ]}
                  />
                  <Select
                    label="Отрасль"
                    value={filterIndustry}
                    onChange={(e) => setFilterIndustry(e.target.value)}
                    options={Object.entries(MEASURE_INDUSTRIES).map(([v, l]) => ({ value: v, label: l }))}
                  />
                </div>
                <div className="mt-4 pt-4 border-t border-ink-line text-xs text-ink-muted">
                  Показано {filtered.length} из {MEASURES.length} мер (демо-набор из 359 реальных)
                </div>
              </Card>
            </aside>

            {/* Measures grid */}
            <div className="space-y-3">
              {filtered.map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(i, 10) * 0.03 }}
                >
                  <MeasureCard measure={m} onOpen={() => setSelected(m)} />
                </motion.div>
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-12 text-ink-muted">
                  Ничего не найдено. Попробуйте другие фильтры.
                </div>
              )}
            </div>
          </div>
        </TabPanel>

        {/* ───── My applications ───── */}
        <TabPanel active={tab === 'my'}>
          <div className="surface-card overflow-hidden">
            <div className="px-5 py-4 bg-bg-band border-b border-ink-line flex items-center gap-3">
              <Inbox className="h-5 w-5 text-ink-muted" />
              <div className="font-serif font-semibold">Мои заявки на меры поддержки</div>
            </div>
            <div className="divide-y divide-ink-line">
              {[
                { id: 'YARP-MZR-2026-3421', title: 'Субсидия на промышленное оборудование', amount: '400 млн сум', status: 'in-review' as const, label: 'На отраслевой экспертизе', date: '10 апр 2026', agency: 'МЭФ' },
                { id: 'YARP-MZR-2026-2895', title: 'Льготный кредит на пополнение оборотных средств', amount: '800 млн сум', status: 'approved' as const, label: 'Одобрено', date: '22 мар 2026', agency: 'ЦБ РУз' },
                { id: 'YARP-MZR-2026-1643', title: 'Резидентство IT-парка', amount: '—', status: 'submitted' as const, label: 'Документы поданы', date: '15 мар 2026', agency: 'IT-парк' },
              ].map((a) => (
                <div key={a.id} className="px-5 py-4 hover:bg-bg-band/50 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-ink leading-tight">{a.title}</div>
                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
                      <span className="font-mono">{a.id}</span>
                      <span>· {a.agency}</span>
                      <span>· {a.date}</span>
                      <span>· {a.amount}</span>
                    </div>
                  </div>
                  <StatusPill status={a.status} label={a.label} />
                  <Button size="sm" variant="ghost">Открыть →</Button>
                </div>
              ))}
            </div>
          </div>
        </TabPanel>

        {/* ───── Wizard ───── */}
        <TabPanel active={tab === 'wizard'}>
          <div className="max-w-3xl mx-auto">
            {wizardMeasure ? (
              <B_ApplyOnceWizard measure={wizardMeasure} onClose={() => { setWizardMeasure(null); setTab('my'); }} />
            ) : (
              <>
                <Card tone="gold" padding="lg" className="mb-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-gold text-white flex items-center justify-center shrink-0">
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>«Подай один раз» — принцип единой формы</CardTitle>
                      <CardDescription className="text-[14px] leading-relaxed">
                        Данные подтягиваются автоматически из OneID, Soliq, Минюста, Кадастра и других подключённых систем. Вы заполняете только то, что нельзя получить автоматически — сумму, цель, дополнительные документы.
                      </CardDescription>
                    </div>
                  </div>
                </Card>

                <CardTitle className="mb-4">Меры, где автозаполнение наиболее эффективно</CardTitle>
                <div className="space-y-3">
                  {MEASURES.filter((m) => m.okCount >= 4).slice(0, 5).map((m) => (
                    <Card hover key={m.id} onClick={() => setWizardMeasure(m)}>
                      <div className="flex items-center gap-4">
                        <div className={cn('rounded-lg px-2.5 py-1 text-xs font-medium', MEASURE_TYPES[m.type].color)}>
                          {MEASURE_TYPES[m.type].label}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-serif font-semibold text-ink text-[15px] leading-tight">{m.titleKey}</div>
                          <div className="text-xs text-ink-muted mt-1">{m.amount} · {m.agency}</div>
                        </div>
                        <Badge variant="success">{m.okCount}/{m.totalCount}</Badge>
                        <ArrowRight className="h-4 w-4 text-ink-muted" />
                      </div>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </div>
        </TabPanel>
      </section>

      {/* ───── Measure passport dialog ───── */}
      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.titleKey}
        description={selected ? `Код ${selected.id} · ${selected.agency} · ${MEASURE_TYPES[selected.type].label}` : ''}
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setSelected(null)}>Закрыть</Button>
            <Button
              leftIcon={<FilePlus2 className="h-4 w-4" />}
              onClick={() => { if (selected) { setWizardMeasure(selected); setSelected(null); setTab('wizard'); } }}
              disabled={selected ? selected.okCount < selected.totalCount - 1 : false}
            >
              Подать заявку
            </Button>
          </>
        }
      >
        {selected && <MeasurePassport measure={selected} />}
      </Dialog>
    </>
  );
}

// ────── Measure card (list item) ──────
function MeasureCard({ measure, onOpen }: { measure: Measure; onOpen: () => void }) {
  const eligibilityPct = (measure.okCount / measure.totalCount) * 100;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-full text-left surface-card surface-card-hover p-5 focus-ring"
    >
      <div className="flex items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={cn('text-xs font-medium px-2 py-0.5 rounded', MEASURE_TYPES[measure.type].color)}>
              {MEASURE_TYPES[measure.type].label}
            </span>
            <span className="text-xs text-ink-muted">{measure.agency}</span>
            <span className="text-xs font-mono text-ink-muted">· {measure.id}</span>
          </div>
          <div className="font-serif font-semibold text-ink text-[16px] leading-snug">
            {measure.titleKey}
          </div>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
            <span><strong className="text-ink">{measure.amount}</strong> · {measure.term}</span>
          </div>
        </div>
        <div className="w-32 shrink-0 text-right">
          <div className="flex items-center justify-end gap-1.5 mb-1.5">
            <span className="text-sm font-semibold text-ink">{measure.okCount}/{measure.totalCount}</span>
            {measure.okCount >= measure.totalCount - 1
              ? <CheckCircle2 className="h-4 w-4 text-success" />
              : <XCircle className="h-4 w-4 text-danger" />}
          </div>
          <ProgressBar
            value={eligibilityPct}
            tone={eligibilityPct >= 80 ? 'success' : 'gold'}
            height="sm"
          />
          <div className="text-xs text-ink-muted mt-1.5">
            {eligibilityPct >= 80 ? 'Подходит' : eligibilityPct >= 60 ? 'Частично' : 'Не подходит'}
          </div>
        </div>
      </div>
    </button>
  );
}

// ────── Measure passport (5 sub-tabs inside the dialog) ──────
function MeasurePassport({ measure }: { measure: Measure }) {
  const [sub, setSub] = useState<'desc' | 'criteria' | 'docs' | 'proc' | 'faq'>('desc');
  return (
    <div>
      <div className="flex gap-1 border-b border-ink-line -mx-6 px-6 mb-5 overflow-x-auto">
        {[
          { id: 'desc', label: 'Описание' },
          { id: 'criteria', label: `Критерии (${measure.okCount}/${measure.totalCount})` },
          { id: 'docs', label: 'Документы' },
          { id: 'proc', label: 'Процедура' },
          { id: 'faq', label: 'FAQ' },
        ].map((s) => (
          <button
            key={s.id}
            onClick={() => setSub(s.id as typeof sub)}
            className={cn(
              'px-3 h-10 text-sm font-medium transition-colors border-b-2 -mb-px whitespace-nowrap',
              sub === s.id ? 'text-navy border-gold' : 'text-ink-muted border-transparent hover:text-ink',
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {sub === 'desc' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <PassportRow label="Сумма" value={measure.amount} />
            <PassportRow label="Срок" value={measure.term} />
            <PassportRow label="Отрасль" value={MEASURE_INDUSTRIES[measure.industry]} />
            <PassportRow label="Орган" value={measure.agency} />
          </div>
          <div className="pt-4 border-t border-ink-line text-sm text-ink leading-relaxed">
            Мера направлена на поддержку {MEASURE_INDUSTRIES[measure.industry].toLowerCase()} с целью {
              measure.type === 'subsidy' ? 'компенсации части расходов на инвестиции и развитие производства' :
              measure.type === 'loan' ? 'обеспечения доступа к льготным кредитным ресурсам' :
              measure.type === 'grant' ? 'безвозвратного финансирования приоритетных проектов' :
              'снижения налоговой нагрузки'
            }.
          </div>
        </div>
      )}
      {sub === 'criteria' && (
        <div className="space-y-2">
          {measure.criteria.map((c) => (
            <div key={c.key} className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-lg border',
              c.ok ? 'bg-success/5 border-success/20' : 'bg-danger/5 border-danger/20',
            )}>
              {c.ok ? <CheckCircle2 className="h-5 w-5 text-success shrink-0" /> : <XCircle className="h-5 w-5 text-danger shrink-0" />}
              <span className={cn('text-sm flex-1', c.ok ? 'text-ink' : 'text-ink font-medium')}>
                {c.label_ru}
              </span>
              {!c.ok && <span className="text-xs text-danger">требует действия</span>}
            </div>
          ))}
        </div>
      )}
      {sub === 'docs' && (
        <ul className="space-y-2">
          {measure.docs.map((d, i) => (
            <li key={i} className="flex items-center gap-3 px-4 py-3 rounded-lg bg-bg-band">
              <FileText className="h-4 w-4 text-gold shrink-0" />
              <span className="text-sm">{d}</span>
            </li>
          ))}
        </ul>
      )}
      {sub === 'proc' && (
        <ol className="space-y-3">
          {[
            'Заполнение заявки через мастер «Подай один раз» — до 15 минут',
            'Автоматическая первичная проверка — 1 рабочий день',
            'Отраслевая экспертиза ведомством — 3–7 рабочих дней',
            'Решение комиссии — 10–20 рабочих дней',
            'Перечисление средств или оформление льготы — 5 рабочих дней после решения',
          ].map((s, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="h-7 w-7 rounded-full bg-gold text-white flex items-center justify-center font-serif font-semibold text-sm shrink-0">
                {i + 1}
              </div>
              <span className="text-sm pt-0.5 leading-relaxed">{s}</span>
            </li>
          ))}
        </ol>
      )}
      {sub === 'faq' && (
        <div className="space-y-3">
          {[
            { q: 'Можно ли подавать заявку повторно при отказе?', a: 'Да, после устранения причин отказа. Минимальный срок — 3 месяца.' },
            { q: 'Что считается налоговой задолженностью?', a: 'Любая непогашенная задолженность по налогам, пеням и штрафам на дату подачи заявки.' },
            { q: 'Возможно ли досрочное погашение льготного кредита?', a: 'Да, без штрафных санкций в любое время.' },
          ].map((f, i) => (
            <details key={i} className="surface-card p-4 group">
              <summary className="cursor-pointer font-medium text-ink flex items-center justify-between">
                {f.q}
                <Clock3 className="h-4 w-4 text-ink-muted group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}

function PassportRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-ink-muted font-medium">{label}</div>
      <div className="font-medium text-ink mt-1">{value}</div>
    </div>
  );
}
