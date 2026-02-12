import { useMemo, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, ClipboardCheck, FileCheck2, GitBranch, Home, PackageCheck, ShieldCheck, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const roles = [
  { id: "buyer", label: "Buyer / Retailer", icon: FileCheck2 },
  { id: "supplier", label: "Supplier", icon: Users },
  { id: "ops", label: "Ops / Processor", icon: ClipboardCheck },
  { id: "admin", label: "Admin / Compliance", icon: ShieldCheck },
] as const;

type RoleId = (typeof roles)[number]["id"];

const Dashboard = () => {
  const [selectedRole, setSelectedRole] = useState<RoleId>("buyer");

  const [reportTemplateSelected, setReportTemplateSelected] = useState(false);
  const [reportScopeSelected, setReportScopeSelected] = useState(false);
  const [supplierPackageSubmitted, setSupplierPackageSubmitted] = useState(false);
  const [opsGapsClosed, setOpsGapsClosed] = useState(false);
  const [adminImpactReviewed, setAdminImpactReviewed] = useState(false);

  const validationReady = reportTemplateSelected && reportScopeSelected && supplierPackageSubmitted && opsGapsClosed;

  const readinessProgress = useMemo(() => {
    const checks = [reportTemplateSelected, reportScopeSelected, supplierPackageSubmitted, opsGapsClosed];
    return (checks.filter(Boolean).length / checks.length) * 100;
  }, [opsGapsClosed, reportScopeSelected, reportTemplateSelected, supplierPackageSubmitted]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Home className="h-4 w-4" />
            Trace Register / ORIGIN · Core System Proof (Pre-MVP)
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">Reporting-Driven Traceability & Compliance</h1>
            <p className="max-w-4xl text-muted-foreground">
              Functional concept prototype showing how rules are defined once, data is collected clearly, readiness is
              validated early, and reporting becomes a predictable outcome.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle>System Readiness Gate (Cross-Flow)</CardTitle>
            <CardDescription>
              Validation is a first-class gate. Reporting and PO submission are blocked until operational readiness is complete.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={readinessProgress} />
            <div className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <GateStatus label="Report template selected" ready={reportTemplateSelected} />
              <GateStatus label="Report scope defined" ready={reportScopeSelected} />
              <GateStatus label="Supplier package accepted" ready={supplierPackageSubmitted} />
              <GateStatus label="PO gaps resolved" ready={opsGapsClosed} />
            </div>
            <div className="rounded-md border bg-white p-3">
              <p className="text-sm">
                Report execution status:{" "}
                {validationReady ? (
                  <Badge className="ml-2" variant="default">
                    Ready to Run
                  </Badge>
                ) : (
                  <Badge className="ml-2" variant="destructive">
                    Blocked by Validation
                  </Badge>
                )}
              </p>
            </div>
          </CardContent>
        </Card>

        <Tabs value={selectedRole} onValueChange={(value) => setSelectedRole(value as RoleId)}>
          <TabsList className="grid h-auto w-full grid-cols-2 gap-2 bg-transparent p-0 md:grid-cols-4">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <TabsTrigger key={role.id} value={role.id} className="h-auto justify-start gap-2 border bg-white px-3 py-2">
                  <Icon className="h-4 w-4" />
                  <span className="text-left">{role.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value="buyer" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Buyer Flow · Generate Compliant Report</CardTitle>
                <CardDescription>Home → Generate Report → Wizard (Template → Scope) → Validation Gate → Run</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3 md:grid-cols-2">
                  <StepCard
                    step="1. Select Template"
                    state={reportTemplateSelected ? "Done" : "Required"}
                    description="Choose a reporting template mapped to shared compliance rules."
                    actionLabel={reportTemplateSelected ? "Template Selected" : "Select Template"}
                    onAction={() => setReportTemplateSelected(true)}
                    disabled={reportTemplateSelected}
                  />
                  <StepCard
                    step="2. Define Scope"
                    state={reportScopeSelected ? "Done" : "Required"}
                    description="Set reporting period and PO scope before execution."
                    actionLabel={reportScopeSelected ? "Scope Confirmed" : "Define Scope"}
                    onAction={() => setReportScopeSelected(true)}
                    disabled={reportScopeSelected}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between rounded-md border bg-slate-50 p-4">
                  <div>
                    <p className="font-medium">Validation Gate</p>
                    <p className="text-sm text-muted-foreground">Blocked if supplier or PO readiness states are incomplete.</p>
                  </div>
                  <Button disabled={!validationReady}>Run Report</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="supplier" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Supplier Flow · Requirement Distribution & Response</CardTitle>
                <CardDescription>Home → Requirements → View package → Submit required data or propose changes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-md border p-4">
                  <p className="mb-2 font-medium">Requirement Package: Q2 Fiber Traceability</p>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    <li>Raw material origin country (required)</li>
                    <li>Processing location and date (required)</li>
                    <li>Certification attachment (required)</li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button onClick={() => setSupplierPackageSubmitted(true)} disabled={supplierPackageSubmitted}>
                    Submit Required Data
                  </Button>
                  <Button variant="outline">Propose Requirement Change</Button>
                </div>
                <Badge variant={supplierPackageSubmitted ? "default" : "secondary"}>
                  {supplierPackageSubmitted ? "Accepted / Ready for Validation" : "Pending Supplier Response"}
                </Badge>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ops" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Ops Flow · Operational Readiness Workspace</CardTitle>
                <CardDescription>Home → Operational Readiness → PO Workspace → PO Detail → Fix gaps → Re-validate</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3 md:grid-cols-3">
                  <ReadinessTile label="PO-1042" status="ready" />
                  <ReadinessTile label="PO-1043" status="blocked" />
                  <ReadinessTile label="PO-1044" status="in-review" />
                </div>
                <div className="rounded-md border p-4">
                  <p className="mb-1 font-medium">PO-1043 Detail</p>
                  <p className="mb-3 text-sm text-muted-foreground">Missing supplier certification and unresolved quantity mismatch.</p>
                  <Button onClick={() => setOpsGapsClosed(true)} disabled={opsGapsClosed}>
                    {opsGapsClosed ? "Re-validated: PO Ready" : "Fix Gaps & Re-Validate"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admin" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Admin Flow · Rule Governance with Impact Awareness</CardTitle>
                <CardDescription>Admin Workspace → Modify rules/templates → Impact analysis → Approve → Publish → Propagate</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-md border p-4">
                  <p className="mb-2 font-medium">Rule Update Proposal</p>
                  <p className="text-sm text-muted-foreground">Require "processing date precision" field for all cotton inputs.</p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <GitBranch className="h-4 w-4" />
                  Impact analysis: 16 active POs, 3 templates, 8 supplier packages affected.
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" onClick={() => setAdminImpactReviewed(true)}>
                    Approve Impact Review
                  </Button>
                  <Button disabled={!adminImpactReviewed}>Publish & Propagate</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card>
          <CardHeader>
            <CardTitle>Core Concept Coverage</CardTitle>
            <CardDescription>What this proof demonstrates from the PRD scope.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <FeatureBullet label="FR-01 Role-Based Home" text="Single home with persona-specific entry points and priorities." />
            <FeatureBullet label="FR-02 Validation First" text="Explicit blocked vs ready states visible before report execution." />
            <FeatureBullet label="FR-03 Operational Readiness" text="PO-level status with gap remediation and re-validation path." />
            <FeatureBullet label="FR-04 Guided Report Generation" text="Template and scope wizard with a validation gate before run." />
            <FeatureBullet label="FR-05 Requirement Response" text="Clear requirement package and supplier response state." />
            <FeatureBullet label="FR-06 Rule Governance" text="Rule edits with impact analysis before publish/propagation." />
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

const GateStatus = ({ label, ready }: { label: string; ready: boolean }) => (
  <div className="flex items-center gap-2">
    {ready ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <AlertCircle className="h-4 w-4 text-amber-600" />}
    <span>{label}</span>
  </div>
);

const StepCard = ({
  step,
  state,
  description,
  actionLabel,
  onAction,
  disabled,
}: {
  step: string;
  state: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
  disabled?: boolean;
}) => (
  <Card className="border-dashed">
    <CardHeader>
      <CardTitle className="text-base">{step}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="flex items-center justify-between">
      <Badge variant={state === "Done" ? "default" : "secondary"}>{state}</Badge>
      <Button size="sm" onClick={onAction} disabled={disabled}>
        {actionLabel}
        <ArrowRight className="ml-1 h-3 w-3" />
      </Button>
    </CardContent>
  </Card>
);

const ReadinessTile = ({ label, status }: { label: string; status: "ready" | "blocked" | "in-review" }) => {
  const config = {
    ready: { tone: "default" as const, text: "Ready", icon: PackageCheck },
    blocked: { tone: "destructive" as const, text: "Blocked", icon: AlertCircle },
    "in-review": { tone: "secondary" as const, text: "In Review", icon: ClipboardCheck },
  }[status];

  const Icon = config.icon;

  return (
    <div className="rounded-md border bg-white p-4">
      <p className="mb-2 font-medium">{label}</p>
      <Badge variant={config.tone} className="mb-2">
        {config.text}
      </Badge>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="h-4 w-4" />
        PO readiness state is explicit.
      </div>
    </div>
  );
};

const FeatureBullet = ({ label, text }: { label: string; text: string }) => (
  <div className="rounded-md border bg-white p-4">
    <p className="font-medium">{label}</p>
    <p className="text-sm text-muted-foreground">{text}</p>
  </div>
);

export default Dashboard;
