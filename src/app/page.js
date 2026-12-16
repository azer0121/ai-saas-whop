"use client";

import React, { useEffect, useState } from "react";

type TemplateCategory = "Image" | "Video" | "Chat" | "Audio";

interface BaseTemplate {
  id: string;
  title: string;
  category: TemplateCategory;
  description: string;
  accentClass: string;
}

interface AppInstance {
  id: string;
  name: string;
  templateId: string;
  createdAt?: string;
}

interface StatsData {
  deployedApps: number;
  totalGenerations: number;
  activeBalance: string;
}

const BASE_TEMPLATES: BaseTemplate[] = [
  {
    id: "ai-image-studio",
    title: "AI IMAGE STUDIO",
    category: "Image",
    description:
      "Generate high-resolution visuals, avatars, and concept art with dynamic prompt controls.",
    accentClass: "border-violet-500/30 text-violet-300 bg-violet-500/10",
  },
  {
    id: "ai-video-studio",
    title: "AI VIDEO STUDIO",
    category: "Video",
    description:
      "Produce short-form motion clips and animated scenes from text or reference images.",
    accentClass: "border-sky-500/30 text-sky-300 bg-sky-500/10",
  },
  {
    id: "ai-companion-chatbot",
    title: "AI COMPANION CHATBOT",
    category: "Chat",
    description:
      "Launch conversational assistants with custom personas, instructions, and memory settings.",
    accentClass: "border-emerald-500/30 text-emerald-300 bg-emerald-500/10",
  },
  {
    id: "audio-transcription-suite",
    title: "AUDIO TRANSCRIPTION SUITE",
    category: "Audio",
    description:
      "Transcribe voice recordings and media files into clean text with fast processing.",
    accentClass: "border-amber-500/30 text-amber-300 bg-amber-500/10",
  },
];

export default function HomeConsolePage() {
  const [instances, setInstances] = useState<AppInstance[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [stats, setStats] = useState<StatsData>({
    deployedApps: 0,
    totalGenerations: 0,
    activeBalance: "$ 0",
  });

  const fetchWorkspaces = async () => {
    setLoading(true);
    setErrorMsg(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const res = await fetch("/api/app-instances", {
        signal: controller.signal,
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      const list: AppInstance[] = Array.isArray(data)
        ? data
        : Array.isArray(data?.instances)
          ? data.instances
          : [];

      setInstances(list);
      setStats((prev) => ({
        ...prev,
        deployedApps: list.length,
        totalGenerations:
          typeof data?.totalGenerations === "number"
            ? data.totalGenerations
            : prev.totalGenerations,
        activeBalance:
          typeof data?.activeBalance === "string"
            ? data.activeBalance
            : prev.activeBalance,
      }));
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setErrorMsg(
          "La requête vers /api/app-instances a expiré. Vérifie la connexion à la base de données."
        );
      } else {
        setErrorMsg(
          "Impossible de charger les workspaces pour le moment. Réessaie dans quelques instants."
        );
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const handleOpenCustomModal = (templateId?: string) => {
    window.dispatchEvent(
      new CustomEvent("open-launch-app-modal", {
        detail: { templateId: templateId ?? "ai-image-studio" },
      })
    );
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* En-tête de la console */}
        <header className="flex flex-col gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              AI SaaS Template
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              APP BUILDER CONSOLE
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Crée et déploie des applications IA sur mesure à partir de modèles prêts à l&apos;emploi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/gallery"
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
            >
              Gallery
            </a>
            <button
              type="button"
              onClick={() => handleOpenCustomModal()}
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-500"
            >
              + Launch New App
            </button>
          </div>
        </header>

        {/* Cartes statistiques */}
        <section
          aria-label="Console metrics"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              DEPLOYED APPS
            </p>
            <p className="mt-2 text-2xl font-bold text-white">
              {loading ? "—" : stats.deployedApps}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Active custom app workspaces
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              TOTAL GENERATIONS
            </p>
            <p className="mt-2 text-2xl font-bold text-white">
              {loading ? "—" : stats.totalGenerations}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Completed AI outputs across apps
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                ACTIVE BALANCE
              </p>
              <a
                href="/pricing"
                className="text-xs font-medium text-violet-400 hover:text-violet-300"
              >
                Add credits
              </a>
            </div>
            <p className="mt-2 text-2xl font-bold text-white">
              {stats.activeBalance}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Available balance for generations
            </p>
          </div>
        </section>

        {/* Section My Deployed App Workspaces */}
        <section aria-label="My deployed app workspaces" className="mt-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold uppercase tracking-wider text-white">
                MY DEPLOYED APP WORKSPACES
              </h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Gère tes instances déployées ou lance un nouvel espace de travail.
              </p>
            </div>

            {errorMsg && (
              <button
                type="button"
                onClick={fetchWorkspaces}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
              >
                Réessayer
              </button>
            )}
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-200"
            >
              {errorMsg}
            </div>
          )}

          {loading ? (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-32 animate-pulse rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5"
                />
              ))}
            </div>
          ) : instances.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/40 px-6 py-10 text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-zinc-200">
                NO ACTIVE APP INSTANCES
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
                Tu n&apos;as pas encore déployé d&apos;application personnalisée. Démarre avec un modèle ci-dessous ou ouvre le créateur custom.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenCustomModal("ai-image-studio")}
                  className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
                >
                  + Launch New App
                </button>
                <a
                  href="#base-templates"
                  className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-800"
                >
                  Voir les modèles
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {instances.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/70 p-5"
                >
                  <div>
                    <span className="inline-block rounded-md bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-300">
                      {app.templateId}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-white">
                      {app.name}
                    </h3>
                  </div>
                  <div className="mt-4 pt-3 border-t border-zinc-800/80 flex justify-end">
                    <a
                      href={`/apps/${app.id}`}
                      className="text-xs font-semibold text-violet-400 hover:text-violet-300"
                    >
                      Ouvrir le workspace →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section Available Base Templates */}
        <section
          id="base-templates"
          aria-label="Available base templates"
          className="mt-12"
        >
          <div className="mb-4">
            <h2 className="text-base font-bold uppercase tracking-wider text-white">
              AVAILABLE BASE TEMPLATES
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Choisis un modèle de départ pour créer rapidement une nouvelle app.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BASE_TEMPLATES.map((tpl) => (
              <article
                key={tpl.id}
                className="flex h-full flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 transition hover:border-zinc-700"
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${tpl.accentClass}`}
                  >
                    {tpl.category}
                  </span>
                  <h3 className="mt-3 text-sm font-bold tracking-wide text-white">
                    {tpl.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {tpl.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenCustomModal(tpl.id)}
                  className="mt-5 w-full rounded-lg border border-zinc-700 bg-zinc-800/80 px-3 py-2 text-xs font-semibold text-white transition hover:border-violet-500/60 hover:bg-violet-600/20"
                >
                  Launch with template
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Pied de page */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row">
          <span>AI SaaS Template — App Builder Console</span>
          <div className="flex items-center gap-4">
            <a href="/pricing" className="hover:text-zinc-300">
              Pricing
            </a>
            <a href="/terms" className="hover:text-zinc-300">
              Terms of Service
            </a>
            <a href="/privacy" className="hover:text-zinc-300">
              Privacy Policy
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
