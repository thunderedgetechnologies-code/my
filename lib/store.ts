import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { defaultSite } from "@/lib/content";

export type EnquiryStatus = "new" | "contacted" | "qualified" | "closed";

export type Enquiry = {
  id: string;
  createdAt: string;
  status: EnquiryStatus;
  type: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

export type CmsPage = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  published: boolean;
  showInNav: boolean;
  createdAt: string;
  updatedAt: string;
};

export type SiteSettings = typeof defaultSite & {
  adminUsername: string;
  adminPasswordHash: string;
};

export type StoreData = {
  settings: SiteSettings;
  enquiries: Enquiry[];
  pages: CmsPage[];
};

const filePath = path.join(process.cwd(), "data", "cms.json");

function defaultPassword() {
  return process.env.ADMIN_PASSWORD || "ThunderEdge@Admin";
}

function defaultUsername() {
  return process.env.ADMIN_USERNAME || "admin";
}

function seed(): StoreData {
  return {
    settings: {
      ...defaultSite,
      adminUsername: defaultUsername(),
      adminPasswordHash: bcrypt.hashSync(defaultPassword(), 10),
    },
    enquiries: [],
    pages: [],
  };
}

function ensureFile() {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(seed(), null, 2));
  }
}

export function readStore(): StoreData {
  ensureFile();
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = JSON.parse(raw) as StoreData;
  parsed.settings = { ...defaultSite, ...parsed.settings };
  if (!parsed.settings.phone) parsed.settings.phone = defaultSite.phone;
  if (!parsed.settings.whatsapp) parsed.settings.whatsapp = defaultSite.whatsapp;
  parsed.enquiries = parsed.enquiries ?? [];
  parsed.pages = parsed.pages ?? [];
  return parsed;
}

export function writeStore(data: StoreData) {
  ensureFile();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

export function getSettings() {
  const { settings } = readStore();
  const { adminPasswordHash: _hash, adminUsername: _user, ...publicSettings } =
    settings;
  void _hash;
  void _user;
  return publicSettings;
}

export function getAdminAccount() {
  const { settings } = readStore();
  return {
    username: settings.adminUsername,
    passwordHash: settings.adminPasswordHash,
  };
}

export function addEnquiry(input: Omit<Enquiry, "id" | "createdAt" | "status">) {
  const store = readStore();
  const enquiry: Enquiry = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  };
  store.enquiries.unshift(enquiry);
  writeStore(store);
  return enquiry;
}

export function updateEnquiryStatus(id: string, status: EnquiryStatus) {
  const store = readStore();
  const item = store.enquiries.find((e) => e.id === id);
  if (!item) return null;
  item.status = status;
  writeStore(store);
  return item;
}

export function getPublishedPages() {
  return readStore().pages.filter((p) => p.published);
}

export function getNavPages() {
  return getPublishedPages().filter((p) => p.showInNav);
}

export function getPageBySlug(slug: string) {
  return getPublishedPages().find((p) => p.slug === slug) ?? null;
}

export function upsertPage(input: {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  published: boolean;
  showInNav: boolean;
}) {
  const store = readStore();
  const now = new Date().toISOString();
  if (input.id) {
    const existing = store.pages.find((p) => p.id === input.id);
    if (!existing) return null;
    Object.assign(existing, {
      slug: input.slug,
      title: input.title,
      excerpt: input.excerpt,
      content: input.content,
      published: input.published,
      showInNav: input.showInNav,
      updatedAt: now,
    });
    writeStore(store);
    return existing;
  }
  const page: CmsPage = {
    id: crypto.randomUUID(),
    slug: input.slug,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    published: input.published,
    showInNav: input.showInNav,
    createdAt: now,
    updatedAt: now,
  };
  store.pages.unshift(page);
  writeStore(store);
  return page;
}

export function deletePage(id: string) {
  const store = readStore();
  const next = store.pages.filter((p) => p.id !== id);
  if (next.length === store.pages.length) return false;
  store.pages = next;
  writeStore(store);
  return true;
}

export function updateSettings(
  patch: Partial<Omit<SiteSettings, "adminPasswordHash">> & {
    adminPassword?: string;
  },
) {
  const store = readStore();
  const { adminPassword, ...rest } = patch;
  store.settings = { ...store.settings, ...rest };
  if (adminPassword && adminPassword.length >= 8) {
    store.settings.adminPasswordHash = bcrypt.hashSync(adminPassword, 10);
  }
  writeStore(store);
  return store.settings;
}
