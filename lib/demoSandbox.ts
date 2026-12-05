import type { Database } from "./database.types";
import { DEMO_SESSION_TOKEN } from "./demo";

type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
type CertRow = Database["public"]["Tables"]["certs"]["Row"];

interface SandboxStore {
  projects: ProjectRow[];
  certs: CertRow[];
  files: Record<string, string>;
  session: {
    user: { id: string; email: string; user_metadata: { name: string } };
    access_token: string;
    expires_at: number;
  } | null;
}

const STORAGE_KEY = "portfolio_admin_demo_v1";

const SEED_PROJECTS: ProjectRow[] = [
  {
    id: "10000000-0000-4000-8000-000000000001",
    title: "SysOps · IT Asset Inventory",
    slug: "it-asset-inventory",
    description:
      "Internal IT inventory registry for hardware assets, VMware vCenter VMs, databases, encrypted credentials, and runbooks.",
    status: "done",
    category: "Operations",
    tech_stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Docker"],
    github_url: "https://github.com/somkid-s5/IT-Asset-Inventory",
    demo_url: "https://demo-sysops.smart-th.com",
    cover_image_url: null,
    content_md:
      "## Architecture\nFull-stack inventory registry with RBAC, audit logging, and vCenter VM discovery.",
    key_features: [
      "Asset, VM, and database inventory with RBAC",
      "Encrypted credentials vault and audit logs",
      "vCenter VM discovery & Excel export",
    ],
    started_at: "2026-08-01",
    finished_at: "2026-11-18",
    published_at: "2026-11-20T09:00:00.000Z",
    created_at: "2026-08-01T09:00:00.000Z",
    updated_at: "2026-12-02T15:00:00.000Z",
  },
  {
    id: "10000000-0000-4000-8000-000000000002",
    title: "Chronicle · Editorial Blog App",
    slug: "blog-app",
    description:
      "Full-stack editorial publishing platform built with Next.js 15, Supabase Native (PostgreSQL + RLS + Auth), and Tiptap rich-text authoring.",
    status: "done",
    category: "Applications",
    tech_stack: ["Next.js 15", "Supabase", "TypeScript", "Tiptap", "Tailwind CSS"],
    github_url: "https://github.com/somkid-s5/blog-app",
    demo_url: "https://demo-blog.smart-th.com",
    cover_image_url: null,
    content_md:
      "## Overview\nEditorial minimal interface with real-time comments, likes, bookmarks, and Thai/English typography.",
    key_features: [
      "Tiptap rich-text editor with HTML sanitization",
      "Supabase Auth + Row Level Security",
      "Likes, bookmarks, comments & view tracking",
    ],
    started_at: "2025-11-01",
    finished_at: "2026-12-05",
    published_at: "2026-12-05T08:00:00.000Z",
    created_at: "2025-11-01T08:00:00.000Z",
    updated_at: "2026-12-05T08:00:00.000Z",
  },
  {
    id: "10000000-0000-4000-8000-000000000003",
    title: "InfraHealth",
    slug: "infrahealth",
    description:
      "Read-only Windows desktop utility for morning infrastructure health checks across servers, Active Directory, Oracle DB, and hardware.",
    status: "done",
    category: "Operations",
    tech_stack: ["Go", "Wails", "React", "TypeScript", "SQLite"],
    github_url: "https://github.com/somkid-s5/infrahealth",
    demo_url: "https://somkid-s5.github.io/infrahealth-showcase/#demo",
    cover_image_url: null,
    content_md:
      "## Morning Round Automation\nConsolidates daily server, AD, and Oracle checks into a single read-only audit dashboard.",
    key_features: [
      "Server memory, AD, and Oracle Listener checks",
      "Local SQLite history and report export",
    ],
    started_at: "2026-06-01",
    finished_at: "2026-11-30",
    published_at: "2026-11-30T05:47:00.000Z",
    created_at: "2026-06-01T05:47:00.000Z",
    updated_at: "2026-11-30T05:47:00.000Z",
  },
  {
    id: "10000000-0000-4000-8000-000000000004",
    title: "NYRA",
    slug: "nyra",
    description:
      "Portable, offline-first System Administrator diagnostic toolkit built with Rust (Ratatui TUI + Clap CLI + Tokio).",
    status: "done",
    category: "Operations",
    tech_stack: ["Rust", "Ratatui", "Clap", "Tokio", "TOML"],
    github_url: "https://github.com/somkid-s5/NYRA",
    demo_url: null,
    cover_image_url: null,
    content_md:
      "## Offline Diagnostics\n12 built-in network, TLS, system, and file diagnostics with TOML workflow runner.",
    key_features: [
      "12 built-in diagnostic tools (net, web, tls, sys, file)",
      "Interactive Ratatui TUI with 4 built-in themes",
    ],
    started_at: "2026-07-01",
    finished_at: "2026-12-02",
    published_at: "2026-12-02T16:24:00.000Z",
    created_at: "2026-07-01T16:24:00.000Z",
    updated_at: "2026-12-02T16:24:00.000Z",
  },
  {
    id: "10000000-0000-4000-8000-000000000005",
    title: "Memory Sprint (น้องจำเก่ง)",
    slug: "memory-sprint",
    description:
      "Interactive 20-image memory training web app with dual text & HTML5 Canvas recall, precision timer, and auto-grading.",
    status: "done",
    category: "Applications",
    tech_stack: ["TypeScript", "Vite", "HTML5 Canvas", "Web Audio API"],
    github_url: "https://github.com/somkid-s5/memory-sprint",
    demo_url: "https://jamgeng.smart-th.com",
    cover_image_url: null,
    content_md: null,
    key_features: [
      "180-image library across 7 categories",
      "HTML5 Canvas drawing + Thai-IME fast typing",
    ],
    started_at: "2026-09-01",
    finished_at: "2026-12-03",
    published_at: "2026-12-03T13:00:00.000Z",
    created_at: "2026-09-01T13:00:00.000Z",
    updated_at: "2026-12-03T13:00:00.000Z",
  },
  {
    id: "10000000-0000-4000-8000-000000000006",
    title: "Smart Knowledge Hub",
    slug: "portfolio-doc",
    description:
      "Technical documentation hub powered by Nextra for system runbooks, cloud notes, and architecture guides.",
    status: "in_progress",
    category: "Knowledge",
    tech_stack: ["Next.js", "Nextra", "MDX", "Tailwind CSS"],
    github_url: "https://github.com/somkid-s5/portfolio-doc",
    demo_url: "https://doc.smart-th.com",
    cover_image_url: null,
    content_md: null,
    key_features: ["MDX documentation with full-text search"],
    started_at: "2026-03-01",
    finished_at: null,
    published_at: "2026-04-14T09:33:00.000Z",
    created_at: "2026-03-01T09:33:00.000Z",
    updated_at: "2026-04-14T09:33:00.000Z",
  },
];

const SEED_CERTS: CertRow[] = [
  {
    id: "20000000-0000-4000-8000-000000000001",
    cert_type: "exam",
    name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    vendor: "Oracle",
    category: "Cloud",
    level: "Foundations",
    status: "passed",
    issue_date: "2025-10-15",
    expiry_date: "2027-10-15",
    credential_id: "OCI-1Z0-1085-25",
    credential_url: "https://www.credly.com/users/somkid-sodsai.cc51961a",
    score: 92,
    highlight: true,
    badge_image_url: null,
    notes: "Core OCI compute, VCN networking, IAM, and storage fundamentals.",
    created_at: "2025-10-15T09:00:00.000Z",
    updated_at: "2025-10-15T09:00:00.000Z",
  },
  {
    id: "20000000-0000-4000-8000-000000000002",
    cert_type: "exam",
    name: "Fortinet Certified Fundamentals in Cybersecurity (FCF)",
    vendor: "Fortinet",
    category: "Security",
    level: "Fundamentals",
    status: "passed",
    issue_date: "2025-12-01",
    expiry_date: "2027-12-01",
    credential_id: "FCF-2025-DEMO",
    credential_url: "https://www.credly.com/users/somkid-sodsai.cc51961a",
    score: null,
    highlight: true,
    badge_image_url: null,
    notes: "Threat landscape and FortiGate fundamentals.",
    created_at: "2025-12-01T09:00:00.000Z",
    updated_at: "2025-12-01T09:00:00.000Z",
  },
  {
    id: "20000000-0000-4000-8000-000000000003",
    cert_type: "exam",
    name: "Microsoft Certified: Azure Administrator Associate (AZ-104)",
    vendor: "Microsoft",
    category: "Cloud",
    level: "Associate",
    status: "in_progress",
    issue_date: null,
    expiry_date: null,
    credential_id: null,
    credential_url: "https://somkid-s5.github.io/az-104-master-cram-book/",
    score: null,
    highlight: false,
    badge_image_url: null,
    notes: "Actively studying via interactive AZ-104 Master Cram Book.",
    created_at: "2026-05-01T09:00:00.000Z",
    updated_at: "2026-08-24T14:12:00.000Z",
  },
  {
    id: "20000000-0000-4000-8000-000000000004",
    cert_type: "training",
    name: "Architecting on AWS Bootcamp",
    vendor: "AWS",
    category: "Cloud",
    level: "Intermediate",
    status: "passed",
    issue_date: "2026-02-20",
    expiry_date: null,
    credential_id: "AWS-BOOTCAMP-2026",
    credential_url: null,
    score: null,
    highlight: false,
    badge_image_url: null,
    notes: "Multi-AZ VPC, ALB, RDS, and IAM architecture labs.",
    created_at: "2026-02-20T09:00:00.000Z",
    updated_at: "2026-02-20T09:00:00.000Z",
  },
];

let memoryStore: SandboxStore | null = null;
const authListeners = new Set<
  (event: string, session: SandboxStore["session"]) => void
>();

function cloneSeed(): SandboxStore {
  return {
    projects: structuredClone(SEED_PROJECTS),
    certs: structuredClone(SEED_CERTS),
    files: {},
    session: null,
  };
}

function loadStore(): SandboxStore {
  if (typeof window === "undefined") {
    if (!memoryStore) memoryStore = cloneSeed();
    return memoryStore;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SandboxStore>;
      if (Array.isArray(parsed.projects) && Array.isArray(parsed.certs)) {
        return {
          projects: parsed.projects,
          certs: parsed.certs,
          files: parsed.files ?? {},
          session: parsed.session ?? null,
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  const initial = cloneSeed();
  saveStore(initial);
  return initial;
}

function saveStore(store: SandboxStore): void {
  memoryStore = store;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore quota errors
    }
  }
}

function setTableRows(
  store: SandboxStore,
  table: "projects" | "certs",
  next: Record<string, unknown>[]
): void {
  if (table === "projects") {
    store.projects = next as unknown as ProjectRow[];
  } else {
    store.certs = next as unknown as CertRow[];
  }
}

export function resetDemoSandbox(): void {
  const current = loadStore();
  const next = cloneSeed();
  next.session = current.session;
  saveStore(next);
}

type QueryFilter =
  | { kind: "eq"; col: string; val: unknown }
  | { kind: "neq"; col: string; val: unknown }
  | { kind: "in"; col: string; vals: unknown[] }
  | { kind: "ilike"; col: string; pattern: string };

interface QueryResult<T = unknown> {
  data: T;
  error: { message: string } | null;
  count?: number;
}

function matchesFilters(row: Record<string, unknown>, filters: QueryFilter[]) {
  return filters.every((f) => {
    const value = row[f.col];
    if (f.kind === "eq") return value === f.val;
    if (f.kind === "neq") return value !== f.val;
    if (f.kind === "in") return f.vals.includes(value);
    if (f.kind === "ilike") {
      const needle = f.pattern.replace(/%/g, "").toLowerCase();
      return String(value ?? "").toLowerCase().includes(needle);
    }
    return true;
  });
}

function pickColumns(
  row: Record<string, unknown>,
  columns?: string
): Record<string, unknown> {
  if (!columns || columns.trim() === "*") return { ...row };
  const cols = columns
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
  const out: Record<string, unknown> = {};
  for (const col of cols) {
    out[col] = row[col];
  }
  return out;
}

class SandboxQueryBuilder {
  private table: "projects" | "certs";
  private op: "select" | "insert" | "update" | "delete" = "select";
  private selectCols = "*";
  private selectCountHead = false;
  private filters: QueryFilter[] = [];
  private orderBy: { col: string; ascending: boolean } | null = null;
  private limitCount: number | null = null;
  private singleMode: "none" | "single" | "maybeSingle" = "none";
  private payload: Record<string, unknown> | Record<string, unknown>[] | null =
    null;
  private returnSelect = false;

  constructor(table: "projects" | "certs") {
    this.table = table;
  }

  select(columns = "*", options?: { count?: string; head?: boolean }) {
    if (this.op === "insert" || this.op === "update") {
      this.returnSelect = true;
    } else {
      this.op = "select";
    }
    this.selectCols = columns;
    this.selectCountHead = Boolean(options?.head);
    return this;
  }

  insert(values: Record<string, unknown> | Record<string, unknown>[]) {
    this.op = "insert";
    this.payload = values;
    return this;
  }

  update(values: Record<string, unknown>) {
    this.op = "update";
    this.payload = values;
    return this;
  }

  delete() {
    this.op = "delete";
    return this;
  }

  eq(col: string, val: unknown) {
    this.filters.push({ kind: "eq", col, val });
    return this;
  }

  neq(col: string, val: unknown) {
    this.filters.push({ kind: "neq", col, val });
    return this;
  }

  in(col: string, vals: unknown[]) {
    this.filters.push({ kind: "in", col, vals });
    return this;
  }

  ilike(col: string, pattern: string) {
    this.filters.push({ kind: "ilike", col, pattern });
    return this;
  }

  order(col: string, opts?: { ascending?: boolean }) {
    this.orderBy = { col, ascending: opts?.ascending !== false };
    return this;
  }

  limit(n: number) {
    this.limitCount = n;
    return this;
  }

  single() {
    this.singleMode = "single";
    return this;
  }

  maybeSingle() {
    this.singleMode = "maybeSingle";
    return this;
  }

  private async execute(): Promise<QueryResult> {
    const store = loadStore();
    const rows = store[this.table] as unknown as Record<string, unknown>[];
    const now = new Date().toISOString();

    if (this.op === "select") {
      let filtered = rows.filter((r) => matchesFilters(r, this.filters));
      if (this.orderBy) {
        const { col, ascending } = this.orderBy;
        filtered = [...filtered].sort((a, b) => {
          const va = String(a[col] ?? "");
          const vb = String(b[col] ?? "");
          const cmp = va.localeCompare(vb);
          return ascending ? cmp : -cmp;
        });
      }
      const totalCount = filtered.length;
      if (this.limitCount !== null) {
        filtered = filtered.slice(0, this.limitCount);
      }
      if (this.selectCountHead) {
        return { data: null, count: totalCount, error: null };
      }
      const projected = filtered.map((r) => pickColumns(r, this.selectCols));
      if (this.singleMode === "single") {
        if (projected.length === 0) {
          return { data: null, error: { message: "Row not found" } };
        }
        return { data: projected[0], error: null };
      }
      if (this.singleMode === "maybeSingle") {
        return { data: projected[0] ?? null, error: null };
      }
      return { data: projected, count: totalCount, error: null };
    }

    if (this.op === "insert") {
      const items = Array.isArray(this.payload)
        ? this.payload
        : this.payload
          ? [this.payload]
          : [];
      const created = items.map((item) => ({
        ...item,
        id:
          typeof item.id === "string" && item.id
            ? item.id
            : crypto.randomUUID(),
        created_at:
          typeof item.created_at === "string" ? item.created_at : now,
        updated_at:
          typeof item.updated_at === "string" ? item.updated_at : now,
      }));
      setTableRows(store, this.table, [...created, ...rows]);
      saveStore(store);

      if (!this.returnSelect && this.singleMode === "none") {
        return { data: null, error: null };
      }
      if (this.singleMode === "single" || this.singleMode === "maybeSingle") {
        return {
          data: created[0] ? pickColumns(created[0], this.selectCols) : null,
          error: null,
        };
      }
      return {
        data: created.map((r) => pickColumns(r, this.selectCols)),
        error: null,
      };
    }

    if (this.op === "update") {
      const updates = (this.payload as Record<string, unknown>) ?? {};
      const updatedRows: Record<string, unknown>[] = [];
      const updatedList = rows.map((row) => {
        if (!matchesFilters(row, this.filters)) return row;
        const next = { ...row, ...updates, updated_at: now };
        updatedRows.push(next);
        return next;
      });
      setTableRows(store, this.table, updatedList);
      saveStore(store);

      if (!this.returnSelect && this.singleMode === "none") {
        return { data: null, error: null };
      }
      if (this.singleMode === "single" || this.singleMode === "maybeSingle") {
        return {
          data: updatedRows[0]
            ? pickColumns(updatedRows[0], this.selectCols)
            : null,
          error: null,
        };
      }
      return {
        data: updatedRows.map((r) => pickColumns(r, this.selectCols)),
        error: null,
      };
    }

    // delete
    setTableRows(
      store,
      this.table,
      rows.filter((row) => !matchesFilters(row, this.filters))
    );
    saveStore(store);
    return { data: null, error: null };
  }

  then<TResult1 = QueryResult, TResult2 = never>(
    onfulfilled?:
      | ((value: QueryResult) => TResult1 | PromiseLike<TResult1>)
      | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return this.execute().then(onfulfilled, onrejected);
  }
}

async function fileToPreviewUrl(file: Blob): Promise<string> {
  if (typeof window === "undefined") return "";
  if (file.size > 400 * 1024) {
    return URL.createObjectURL(file);
  }
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () =>
      resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => resolve(URL.createObjectURL(file));
    reader.readAsDataURL(file);
  });
}

export function createDemoSupabaseClient() {
  return {
    auth: {
      async getUser() {
        const store = loadStore();
        return {
          data: { user: store.session?.user ?? null },
          error: null,
        };
      },
      async getSession() {
        const store = loadStore();
        return {
          data: { session: store.session },
          error: null,
        };
      },
      async signInWithPassword({
        email,
        password,
      }: {
        email: string;
        password: string;
      }) {
        if (!email.trim() || password.length < 6) {
          return {
            data: { user: null, session: null },
            error: {
              message:
                "Please enter an email and a password of at least 6 characters.",
            },
          };
        }
        const store = loadStore();
        const session = {
          user: {
            id: "demo-sandbox-admin",
            email: email.trim(),
            user_metadata: { name: "Demo Visitor" },
          },
          access_token: DEMO_SESSION_TOKEN,
          expires_at: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
        };
        store.session = session;
        saveStore(store);
        authListeners.forEach((cb) => cb("SIGNED_IN", session));
        return {
          data: { user: session.user, session },
          error: null,
        };
      },
      async signOut() {
        const store = loadStore();
        store.session = null;
        saveStore(store);
        authListeners.forEach((cb) => cb("SIGNED_OUT", null));
        return { error: null };
      },
      onAuthStateChange(
        cb: (event: string, session: SandboxStore["session"]) => void
      ) {
        authListeners.add(cb);
        return {
          data: {
            subscription: {
              unsubscribe: () => {
                authListeners.delete(cb);
              },
            },
          },
        };
      },
    },
    from(table: "projects" | "certs") {
      return new SandboxQueryBuilder(table);
    },
    storage: {
      from(bucket: string) {
        return {
          async upload(path: string, file: Blob) {
            const store = loadStore();
            const url = await fileToPreviewUrl(file);
            store.files[`${bucket}/${path}`] = url;
            saveStore(store);
            return { data: { path }, error: null };
          },
          getPublicUrl(path: string) {
            const store = loadStore();
            const storedUrl = store.files[`${bucket}/${path}`];
            return {
              data: {
                publicUrl:
                  storedUrl || `https://demo-sandbox.invalid/${bucket}/${path}`,
              },
            };
          },
          async remove(paths: string[]) {
            const store = loadStore();
            for (const p of paths) {
              delete store.files[`${bucket}/${p}`];
            }
            saveStore(store);
            return { data: [], error: null };
          },
        };
      },
    },
  };
}
