"use client";

import { useState } from "react";
import { Mail, Quote, XCircle } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button, Card, Label, Textarea } from "../ui";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui-client";

// The Social Impact page's browser pieces: the click-to-cycle mission quote, the two ESG charts and
// the decline form. Quotes, chart rows and deal names arrive as props from the server page, after
// the gate (the decline reasons too, since they match the data file's DeclineReason list). As in the app, the form's buttons don't send anything.

type MissionQuote = { quote: string; source: string };

/** The app's mission quote banner: clicking it shows the next quote. */
export function MissionQuoteBanner({ quotes, author }: { quotes: MissionQuote[]; author: string }) {
  const [index, setIndex] = useState(0);
  const current = quotes[index];
  if (!current) return null;
  return (
    <Card
      role="button"
      tabIndex={0}
      aria-label="Show the next quote"
      onClick={() => setIndex((i) => (i + 1) % quotes.length)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIndex((i) => (i + 1) % quotes.length);
        }
      }}
      className="cursor-pointer border-0 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-6 shadow-2xl md:p-8"
    >
      <div className="flex items-start gap-4 md:gap-6">
        <Quote aria-hidden="true" className="size-8 shrink-0 text-amber-400 md:size-12" />
        <div key={index} className="min-w-0 flex-1 animate-in duration-300 fade-in">
          <p className="font-serif text-xl leading-relaxed text-white italic md:text-2xl">&ldquo;{current.quote}&rdquo;</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-medium text-amber-400">{author}</p>
              <p className="text-sm text-slate-400">{current.source}</p>
            </div>
            <p className="text-sm text-slate-500">Click for next quote</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

type Slice = { name: string; value: number; color: string };

export const pieLabel = ({ name, value }: { name?: string; value?: number }) => `${name}: ${value}`;

export function EsgDistributionChart({ data }: { data: Slice[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" label={pieLabel}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function EsgScoresChart({ data }: { data: { name: string; overall: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10 }} />
        <YAxis type="category" dataKey="name" tick={{ fontSize: 9 }} width={100} />
        <Tooltip />
        <Bar dataKey="overall" name="Overall ESG" fill="#0d9488" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

/** The app's "Decline Investment Form": local state only, its buttons were not wired to anything. */
export function DeclineForm({ deals, reasons }: { deals: { id: string; companyName: string }[]; reasons: string[] }) {
  const [form, setForm] = useState({ dealId: "", reason: "", notes: "" });
  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-2">
          <Label id="decline-deal">Deal</Label>
          <Select value={form.dealId} onValueChange={(v) => setForm((p) => ({ ...p, dealId: v }))}>
            <SelectTrigger aria-labelledby="decline-deal" className="w-full">
              <SelectValue placeholder="Select deal" />
            </SelectTrigger>
            <SelectContent>
              {deals.map((deal) => (
                <SelectItem key={deal.id} value={deal.id}>
                  {deal.companyName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label id="decline-reason">Decline Reason</Label>
          <Select value={form.reason} onValueChange={(v) => setForm((p) => ({ ...p, reason: v }))}>
            <SelectTrigger aria-labelledby="decline-reason" className="w-full">
              <SelectValue placeholder="Select reason" />
            </SelectTrigger>
            <SelectContent>
              {reasons.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="decline-notes">Notes</Label>
          <Textarea
            id="decline-notes"
            placeholder="Additional context for decline..."
            value={form.notes}
            onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
          />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button type="button" className="bg-rose-600 hover:bg-rose-700">
          <XCircle aria-hidden="true" className="mr-2 size-4" />
          Submit Decline
        </Button>
        <Button type="button" variant="outline">
          <Mail aria-hidden="true" className="mr-2 size-4" />
          Generate Response Letter
        </Button>
      </div>
    </>
  );
}
