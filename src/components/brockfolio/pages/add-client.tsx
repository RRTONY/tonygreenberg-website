"use client";

import { useState, type ChangeEvent } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import {
  Building2,
  Calendar,
  ChevronDown,
  DollarSign,
  FileText,
  Handshake,
  Palette,
  Plus,
  Save,
  TrendingUp,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import type { AddPlaceholders } from "@/lib/content/brockfolio/pages/add";
import { cn } from "@/lib/utils";
import { Button } from "../ui";

// The Data Entry forms (the app's DataEntry.tsx). As in the app nothing is stored: a valid form shows
// "… added successfully!" and closes, a missing required field shows "Please fill in required
// fields". Changed: the fields use Formik + Yup (CONTRIBUTING rule 6) instead of a useState per form,
// labels are tied to their inputs, and the close X has a label. Example placeholders that name real
// holdings arrive as props from the server.

type FormType = "investment" | "loan" | "art";

const GRADES = ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "F"].map((g) => ({ value: g, label: g }));
const SECTORS = ["Crypto", "DeFi", "NFT", "Gaming", "AI", "Real Estate", "Healthcare", "Media/Entertainment", "Fintech", "SaaS", "E-commerce", "Marine", "Other"].map(
  (s) => ({ value: s, label: s }),
);
const ROLES = [
  { value: "founder", label: "Founder" },
  { value: "co-founder", label: "Co-Founder" },
  { value: "investor", label: "Investor" },
  { value: "advisor", label: "Advisor" },
];
const STATUSES = [
  { value: "active", label: "Active" },
  { value: "exited", label: "Exited" },
  { value: "failed", label: "Failed" },
  { value: "acquired", label: "Acquired" },
  { value: "ipo", label: "IPO" },
];
const ART_TYPES = [
  { value: "nft", label: "NFT" },
  { value: "painting", label: "Painting" },
  { value: "sculpture", label: "Sculpture" },
  { value: "photography", label: "Photography" },
  { value: "mixed_media", label: "Mixed Media" },
  { value: "other", label: "Other" },
];

const investmentInitial = () => ({
  name: "",
  type: "investor",
  sector: "Crypto",
  yearStarted: new Date().getFullYear().toString(),
  initialInvestment: "",
  currentValue: "",
  status: "active",
  impactScore: "B",
  moneyMade: "B",
  timeToLiquidity: "C",
  transformationPotential: "B",
  description: "",
});
const loanInitial = { borrower: "", relationship: "", amount: "", dateIssued: "", dueDate: "", interestRate: "", collateral: "", notes: "" };
const artInitial = { title: "", artist: "", type: "nft", acquisitionDate: "", purchasePrice: "", currentValue: "", location: "", notes: "" };

const required = Yup.string().trim().required();
const investmentSchema = Yup.object({ name: required, initialInvestment: required });
const loanSchema = Yup.object({ borrower: required, amount: required });
const artSchema = Yup.object({ title: required, artist: required });

const CONTROL = "w-full rounded-lg border border-slate-700 bg-slate-900 py-2 pr-4 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none";

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  required?: boolean;
};

function FieldLabel({ id, label, required }: Pick<FieldProps, "id" | "label" | "required">) {
  return (
    <label htmlFor={id} className="mb-1 block text-sm font-medium text-slate-300">
      {label} {required && <span className="text-rose-400">*</span>}
    </label>
  );
}

function InputField({ id, label, value, onChange, required, type = "text", placeholder = "", icon: Icon }: FieldProps & { type?: string; placeholder?: string; icon?: LucideIcon }) {
  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      <div className="relative">
        {Icon && <Icon aria-hidden="true" className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-500" />}
        <input id={id} name={id} type={type} value={value} onChange={onChange} placeholder={placeholder} className={cn(CONTROL, Icon ? "pl-10" : "pl-4")} />
      </div>
    </div>
  );
}

function SelectField({ id, label, value, onChange, required, options }: FieldProps & { options: { value: string; label: string }[] }) {
  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      <div className="relative">
        <select id={id} name={id} value={value} onChange={onChange} className={cn(CONTROL, "appearance-none pl-4")}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500" />
      </div>
    </div>
  );
}

function TextAreaField({ id, label, value, onChange, placeholder = "" }: FieldProps & { placeholder?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-slate-300">
        {label}
      </label>
      <textarea id={id} name={id} value={value} onChange={onChange} placeholder={placeholder} rows={3} className={cn(CONTROL, "resize-none pl-4")} />
    </div>
  );
}

function FormShell({
  title,
  icon: Icon,
  iconClass,
  saveLabel,
  saveClass,
  onClose,
  onSubmit,
  children,
}: {
  title: string;
  icon: LucideIcon;
  iconClass: string;
  saveLabel: string;
  saveClass: string;
  onClose: () => void;
  onSubmit: (e?: React.FormEvent<HTMLFormElement>) => void;
  children: React.ReactNode;
}) {
  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
          <Icon aria-hidden="true" className={cn("size-5", iconClass)} />
          {title}
        </h2>
        <button type="button" onClick={onClose} aria-label="Close form" className="text-slate-400 hover:text-white">
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{children}</div>
      <div className="mt-6 flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" className={saveClass}>
          <Save aria-hidden="true" className="mr-2 size-4" />
          {saveLabel}
        </Button>
      </div>
    </form>
  );
}

/** Formik's submit, plus the app's toast when a required field is empty. */
function submitWithToast(formik: { submitForm: () => Promise<unknown>; validateForm: () => Promise<object> }) {
  return async (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    const errors = await formik.validateForm();
    if (Object.keys(errors).length > 0) {
      toast.error("Please fill in required fields");
      return;
    }
    await formik.submitForm();
  };
}

function InvestmentForm({ onClose }: { onClose: () => void }) {
  const f = useFormik({
    initialValues: investmentInitial(),
    validationSchema: investmentSchema,
    onSubmit: (v, { resetForm }) => {
      toast.success(`Investment "${v.name}" added successfully!`);
      resetForm({ values: investmentInitial() });
      onClose();
    },
  });
  const v = f.values;
  return (
    <FormShell title="Add Investment" icon={TrendingUp} iconClass="text-cyan-400" saveLabel="Save Investment" saveClass="bg-cyan-600 hover:bg-cyan-700" onClose={onClose} onSubmit={submitWithToast(f)}>
      <InputField id="name" label="Investment Name" value={v.name} onChange={f.handleChange} placeholder="e.g., Acme Corp" required icon={Building2} />
      <SelectField id="type" label="Role" value={v.type} onChange={f.handleChange} options={ROLES} required />
      <SelectField id="sector" label="Sector" value={v.sector} onChange={f.handleChange} options={SECTORS} />
      <InputField id="yearStarted" label="Year Started" value={v.yearStarted} onChange={f.handleChange} type="number" icon={Calendar} />
      <InputField id="initialInvestment" label="Initial Investment ($)" value={v.initialInvestment} onChange={f.handleChange} placeholder="e.g., 500000" required icon={DollarSign} />
      <InputField id="currentValue" label="Current Value ($)" value={v.currentValue} onChange={f.handleChange} placeholder="e.g., 750000" icon={DollarSign} />
      <SelectField id="status" label="Status" value={v.status} onChange={f.handleChange} options={STATUSES} />
      <fieldset className="md:col-span-2">
        <legend className="mb-2 block text-sm font-medium text-slate-300">Grades</legend>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <SelectField id="impactScore" label="Impact" value={v.impactScore} onChange={f.handleChange} options={GRADES} />
          <SelectField id="moneyMade" label="Money Made" value={v.moneyMade} onChange={f.handleChange} options={GRADES} />
          <SelectField id="timeToLiquidity" label="Time to Liquidity" value={v.timeToLiquidity} onChange={f.handleChange} options={GRADES} />
          <SelectField id="transformationPotential" label="Transformation" value={v.transformationPotential} onChange={f.handleChange} options={GRADES} />
        </div>
      </fieldset>
      <div className="md:col-span-2">
        <TextAreaField id="description" label="Description" value={v.description} onChange={f.handleChange} placeholder="Brief description of the investment..." />
      </div>
    </FormShell>
  );
}

function LoanForm({ onClose }: { onClose: () => void }) {
  const f = useFormik({
    initialValues: loanInitial,
    validationSchema: loanSchema,
    onSubmit: (v, { resetForm }) => {
      toast.success(`Loan to "${v.borrower}" added successfully!`);
      resetForm();
      onClose();
    },
  });
  const v = f.values;
  return (
    <FormShell title="Add Loan" icon={Handshake} iconClass="text-amber-400" saveLabel="Save Loan" saveClass="bg-amber-600 hover:bg-amber-700" onClose={onClose} onSubmit={submitWithToast(f)}>
      <InputField id="borrower" label="Borrower Name" value={v.borrower} onChange={f.handleChange} placeholder="e.g., John Doe" required icon={User} />
      <InputField id="relationship" label="Relationship" value={v.relationship} onChange={f.handleChange} placeholder="e.g., Business Partner" />
      <InputField id="amount" label="Loan Amount ($)" value={v.amount} onChange={f.handleChange} placeholder="e.g., 100000" required icon={DollarSign} />
      <InputField id="interestRate" label="Interest Rate (%)" value={v.interestRate} onChange={f.handleChange} placeholder="e.g., 8" type="number" />
      <InputField id="dateIssued" label="Date Issued" value={v.dateIssued} onChange={f.handleChange} type="date" icon={Calendar} />
      <InputField id="dueDate" label="Due Date" value={v.dueDate} onChange={f.handleChange} type="date" icon={Calendar} />
      <InputField id="collateral" label="Collateral" value={v.collateral} onChange={f.handleChange} placeholder="e.g., Equity stake" />
      <div className="md:col-span-2">
        <TextAreaField id="notes" label="Notes" value={v.notes} onChange={f.handleChange} placeholder="Additional details about the loan..." />
      </div>
    </FormShell>
  );
}

function ArtForm({ onClose, placeholders }: { onClose: () => void; placeholders: AddPlaceholders }) {
  const f = useFormik({
    initialValues: artInitial,
    validationSchema: artSchema,
    onSubmit: (v, { resetForm }) => {
      toast.success(`Art piece "${v.title}" added successfully!`);
      resetForm();
      onClose();
    },
  });
  const v = f.values;
  return (
    <FormShell title="Add Art Piece" icon={Palette} iconClass="text-violet-400" saveLabel="Save Art Piece" saveClass="bg-violet-600 hover:bg-violet-700" onClose={onClose} onSubmit={submitWithToast(f)}>
      <InputField id="title" label="Title" value={v.title} onChange={f.handleChange} placeholder={placeholders.artTitle} required icon={FileText} />
      <InputField id="artist" label="Artist" value={v.artist} onChange={f.handleChange} placeholder={placeholders.artArtist} required icon={User} />
      <SelectField id="type" label="Type" value={v.type} onChange={f.handleChange} options={ART_TYPES} />
      <InputField id="acquisitionDate" label="Acquisition Date" value={v.acquisitionDate} onChange={f.handleChange} type="date" icon={Calendar} />
      <InputField id="purchasePrice" label="Purchase Price ($)" value={v.purchasePrice} onChange={f.handleChange} placeholder="e.g., 500000" icon={DollarSign} />
      <InputField id="currentValue" label="Current Value ($)" value={v.currentValue} onChange={f.handleChange} placeholder="e.g., 750000" icon={DollarSign} />
      <InputField id="location" label="Location" value={v.location} onChange={f.handleChange} placeholder={placeholders.artLocation} />
      <div className="md:col-span-2">
        <TextAreaField id="notes" label="Notes" value={v.notes} onChange={f.handleChange} placeholder="Provenance, condition, or other details..." />
      </div>
    </FormShell>
  );
}

const CARDS: { type: FormType; title: string; description: string; icon: LucideIcon; color: string }[] = [
  { type: "investment", title: "New Investment", description: "Add a company, fund, or asset investment", icon: TrendingUp, color: "bg-linear-to-br from-cyan-500 to-blue-600" },
  { type: "loan", title: "New Loan", description: "Track a loan to a friend or associate", icon: Handshake, color: "bg-linear-to-br from-amber-500 to-orange-600" },
  { type: "art", title: "New Art Piece", description: "Add NFT or physical art to collection", icon: Palette, color: "bg-linear-to-br from-violet-500 to-purple-600" },
];

export function DataEntryForms({ placeholders }: { placeholders: AddPlaceholders }) {
  const [activeForm, setActiveForm] = useState<FormType | null>(null);
  const close = () => setActiveForm(null);
  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {CARDS.map(({ type, title, description, icon: Icon, color }) => (
          <button
            key={type}
            type="button"
            onClick={() => setActiveForm(type)}
            aria-pressed={activeForm === type}
            className={cn(
              "group rounded-xl border border-slate-700 bg-slate-800/50 p-6 text-left transition-all hover:bg-slate-800",
              activeForm === type && "ring-2 ring-cyan-500",
            )}
          >
            <div className={cn("mb-4 flex size-12 items-center justify-center rounded-lg", color)}>
              <Icon aria-hidden="true" className="size-6 text-white" />
            </div>
            <h3 className="mb-1 text-lg font-semibold text-white transition-colors group-hover:text-cyan-400">{title}</h3>
            <p className="text-sm text-slate-400">{description}</p>
          </button>
        ))}
      </div>

      {activeForm === "investment" && <InvestmentForm onClose={close} />}
      {activeForm === "loan" && <LoanForm onClose={close} />}
      {activeForm === "art" && <ArtForm onClose={close} placeholders={placeholders} />}

      {!activeForm && (
        <div className="py-8 text-center text-slate-400">
          <Plus aria-hidden="true" className="mx-auto mb-4 size-12 opacity-50" />
          <p>Select a category above to add new data to your portfolio</p>
        </div>
      )}
    </>
  );
}
