import { Bell, Building2, Clock, Save, Shield, User } from "lucide-react";
import type { ShareLinkSummary } from "@/app/brockfolio/actions";
import type { BrockfolioRole } from "@/lib/brockfolio/access-rules";
import { Button, Input, Label, Separator } from "../ui";
import { Switch } from "../ui-client";
import { ShareLinksCard } from "./settings-client";

// The Manus app's Settings page (client/src/pages/Settings.tsx, route "/settings"), as a Server
// Component. Like the app, the form fields and switches are local only (its Save button saved
// nothing; it does the same here). New: the owner gets a "Share links" card to create, list and
// revoke the password-protected Public View links (the app's accessToken router had no screen).
// The app's "executive-card" class had no CSS, so the sections are plain padded blocks as there.
// framer-motion → CSS: header and sections fade up with the app's 0.1 s stagger.
// Phone fix: the two-column field grids stack under sm (the app's grid-cols-2 squeezed inputs at 375px).

const SECTION = "animate-in duration-500 fill-mode-both fade-in slide-in-from-bottom-5";

function Field({ id, label, type, defaultValue }: { id: string; label: string; type?: string; defaultValue: string }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} defaultValue={defaultValue} />
    </div>
  );
}

function Toggle({ title, description, defaultChecked }: { title: string; description: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="font-medium text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} aria-label={title} />
    </div>
  );
}

function SectionTitle({ icon: Icon, children }: { icon: typeof User; children: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <Icon aria-hidden="true" className="size-5 text-primary" />
      <h2 className="font-serif text-lg font-semibold text-foreground">{children}</h2>
    </div>
  );
}

export function SettingsPage({ role, shareLinks }: { role: BrockfolioRole; shareLinks: ShareLinkSummary[] }) {
  return (
    <div className="max-w-4xl p-0 md:p-8">
      <div className="mb-8 animate-in duration-500 fade-in slide-in-from-top-5">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Settings</h1>
        <p className="mt-2 text-muted-foreground">Manage your dashboard preferences and notifications</p>
      </div>

      <div className="space-y-8">
        <div className={`${SECTION} delay-100`}>
          <div className="p-6">
            <SectionTitle icon={User}>Profile</SectionTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field id="name" label="Full Name" defaultValue="SIE Admin" />
              <Field id="email" label="Email" type="email" defaultValue="admin@sie.io" />
              <Field id="phone" label="Phone" type="tel" defaultValue="+1 (555) 123-4567" />
              <Field id="timezone" label="Timezone" defaultValue="America/New_York" />
            </div>
          </div>
        </div>

        <div className={`${SECTION} delay-200`}>
          <div className="p-6">
            <SectionTitle icon={Building2}>Organization</SectionTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field id="org-name" label="Family Office Name" defaultValue="SIE" />
              <Field id="portfolio-manager" label="Portfolio Manager Email" type="email" defaultValue="portfolio@sie.io" />
            </div>
          </div>
        </div>

        <div className={`${SECTION} delay-300`}>
          <div className="p-6">
            <SectionTitle icon={Bell}>Notifications</SectionTitle>
            <div className="space-y-6">
              <Toggle title="Weekly Recap" description="Receive a weekly summary of portfolio activity" defaultChecked />
              <Separator />
              <Toggle title="Deadline Alerts" description="Get notified when deadlines are approaching or overdue" defaultChecked />
              <Separator />
              <Toggle title="Compliance Warnings" description="Alert when a company falls below compliance threshold" defaultChecked />
              <Separator />
              <Toggle title="Report Submissions" description="Notify when portfolio companies submit reports" />
            </div>
          </div>
        </div>

        <div className={`${SECTION} delay-400`}>
          <div className="p-6">
            <SectionTitle icon={Clock}>Escalation Settings</SectionTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field id="reminder-days" label="First Reminder (days after due)" type="number" defaultValue="3" />
              <Field id="warning-days" label="Warning Letter (days after due)" type="number" defaultValue="14" />
              <Field id="escalation-days" label="Escalation Call (days after due)" type="number" defaultValue="21" />
              <Field id="review-days" label="Formal Review (days after due)" type="number" defaultValue="30" />
            </div>
          </div>
        </div>

        <div className={`${SECTION} delay-500`}>
          <div className="p-6">
            <SectionTitle icon={Shield}>Security</SectionTitle>
            <div className="space-y-6">
              <Toggle title="Two-Factor Authentication" description="Add an extra layer of security to your account" defaultChecked />
              <Separator />
              <Toggle title="Session Timeout" description="Automatically log out after 30 minutes of inactivity" defaultChecked />
            </div>
          </div>
        </div>

        {role === "owner" && (
          <div className={`${SECTION} delay-500`}>
            <ShareLinksCard initialLinks={shareLinks} />
          </div>
        )}

        <div className={`${SECTION} flex justify-end delay-600`}>
          <Button type="button" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Save aria-hidden="true" className="mr-2 size-4" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
