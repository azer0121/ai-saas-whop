// ============================================================
// ÉTAPE 1 : dans les imports du haut du fichier, remplacez la ligne
// "react-icons/fa" par celle-ci (ajout de FaVideo et FaComments)
// ============================================================
import { FaRocket, FaCompass, FaRegFolderOpen, FaPlus, FaTrash, FaExternalLinkAlt, FaImage, FaMagic, FaArrowRight, FaDownload, FaVideo, FaComments } from "react-icons/fa";


// ============================================================
// ÉTAPE 2 : collez ce bloc juste AU-DESSUS de
// "export default function PlatformDashboard()"
// ============================================================
function TemplateIcon({ id = "", className = "" }) {
  const key = String(id).toLowerCase();
  if (key.includes("video")) return <FaVideo className={className} />;
  if (key.includes("chat")) return <FaComments className={className} />;
  if (key.includes("image")) return <FaImage className={className} />;
  return <FaMagic className={className} />;
}


// ============================================================
// ÉTAPE 3 : dans le composant, juste après la ligne
//   const templates = getAllTemplates();
// ajoutez :
// ============================================================
const firstName = session?.user?.name?.split(" ")[0];

const openTemplateModal = (temp) => {
  setSelectedTemplateId(temp.id);
  setCustomPrompt(temp.defaultConfig?.systemPrompt || "");
  setShowModal(true);
};


// ============================================================
// ÉTAPE 4 : remplacez TOUT le bloc  <main ...> ... </main>
// (de "<main" jusqu'à "</main>") par ce qui suit.
// Le modal "Launch New App" en dessous n'est pas touché.
// ============================================================
<main className="flex-1 max-w-7xl w-full mx-auto px-4 py-10 sm:px-6 lg:px-8 flex flex-col gap-10 overflow-y-auto scrollbar-subtle">

  {/* En-tête */}
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-divider/40 pb-8">
    <div className="space-y-2">
      <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
        {status === "authenticated" && firstName ? `Welcome back, ${firstName}` : "AI app builder"}
      </h1>
      <p className="text-sm text-secondary-text max-w-xl leading-relaxed">
        Turn a template into your own AI app: choose the model, set the price in credits and share a link.
      </p>
    </div>
    {status === "authenticated" && (
      <button
        onClick={() => setShowModal(true)}
        className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-full text-sm font-bold transition-all shadow-lg shadow-primary/20 flex items-center gap-2 cursor-pointer active:scale-95 shrink-0"
      >
        <FaPlus className="text-xs" /> New app
      </button>
    )}
  </div>

  {status === "unauthenticated" ? (
    <div className="flex flex-col items-center text-center py-16 gap-8">
      <div className="space-y-3 max-w-lg">
        <h2 className="text-2xl font-black tracking-tight">Your own AI image, video and chat apps, ready in minutes</h2>
        <p className="text-sm text-secondary-text leading-relaxed">
          Sign in to pick a template, connect a model and publish an app with your own name and theme.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl">
        {templates.map((temp) => (
          <div key={temp.id} className="bg-bg-card/40 border border-divider/40 rounded-xl p-4 text-left space-y-2">
            <TemplateIcon id={temp.id} className="text-primary" />
            <p className="text-sm font-bold">{temp.name}</p>
            <p className="text-xs text-secondary-text leading-relaxed line-clamp-2">{temp.description}</p>
          </div>
        ))}
      </div>
      <Link
        href="/login"
        className="bg-primary text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-primary-hover transition-all shadow-lg shadow-primary/20"
      >
        Sign in to get started
      </Link>
    </div>
  ) : loading ? (
    <div className="flex-1 flex items-center justify-center py-20">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  ) : (
    <div className="space-y-12">

      {/* Chiffres clés : une seule bande au lieu de trois cartes identiques */}
      <div className="grid grid-cols-1 sm:grid-cols-3 rounded-xl border border-divider/50 bg-bg-card divide-y sm:divide-y-0 sm:divide-x divide-divider/50">
        <div className="p-5 space-y-1">
          <p className="text-3xl font-black text-white">{appInstances.length}</p>
          <p className="text-xs text-secondary-text font-semibold">Apps online</p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-3xl font-black text-white">{creationsCount}</p>
          <p className="text-xs text-secondary-text font-semibold">Generations completed</p>
        </div>
        <div className="p-5 flex items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-3xl font-black text-white">$ {session?.user?.credits || "0"}</p>
            <p className="text-xs text-secondary-text font-semibold">Credits available</p>
          </div>
          <Link
            href="/pricing"
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5 shrink-0"
          >
            <FaPlus className="text-[9px]" /> Add credits
          </Link>
        </div>
      </div>

      {/* Mes apps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FaRegFolderOpen className="text-primary text-sm" />
          <h3 className="text-base font-extrabold">Your apps</h3>
          {appInstances.length > 0 && (
            <span className="text-xs font-bold text-secondary-text bg-bg-card border border-divider/50 rounded-full px-2 py-0.5">
              {appInstances.length}
            </span>
          )}
        </div>

        {appInstances.length === 0 ? (
          <div className="border border-dashed border-divider/60 bg-bg-card/20 rounded-xl p-8 sm:p-10 space-y-8">
            <div className="space-y-1 text-center">
              <h4 className="text-lg font-extrabold">Launch your first app in three steps</h4>
              <p className="text-xs text-secondary-text">Nothing to code: you can change everything later.</p>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
              {[
                { t: "Choose a template", d: "Image studio, video studio or chatbot." },
                { t: "Set it up", d: "Name, model, credit cost and theme." },
                { t: "Share the link", d: "Your users generate, you earn credits." }
              ].map((s, i) => (
                <li key={s.t} className="flex gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-primary/15 text-primary text-xs font-black flex items-center justify-center">{i + 1}</span>
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold">{s.t}</p>
                    <p className="text-xs text-secondary-text leading-relaxed">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex justify-center">
              <button
                onClick={() => setShowModal(true)}
                className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <FaPlus className="text-xs" /> Create my first app
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {appInstances.map((app) => {
              const temp = templates.find(t => t.id === app.templateId) || {};
              return (
                <div
                  key={app.id}
                  className="bg-bg-card border border-divider/50 rounded-xl p-5 flex flex-col justify-between gap-5 hover:border-primary/40 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                          <TemplateIcon id={app.templateId} className="text-primary text-sm" />
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-sm font-extrabold truncate">{app.name}</h4>
                          <p className="text-xs text-secondary-text truncate">{temp.name || app.templateId}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteApp(app.id)}
                        className="text-secondary-text hover:text-red-500 transition-colors p-1.5 shrink-0"
                        title="Delete app"
                        aria-label={`Delete ${app.name}`}
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </div>
                    <Link href={`/app/${app.id}`} className="block text-xs text-primary hover:underline truncate">
                      /app/{app.id}
                    </Link>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-divider/40 pt-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/app/${app.id}`}
                        className="flex-1 py-2 bg-primary-text dark:bg-white text-bg-page dark:text-neutral-900 rounded-lg text-center text-xs font-bold hover:opacity-90 transition-all flex items-center justify-center gap-1.5 active:scale-95"
                      >
                        <FaExternalLinkAlt size={10} />
                        <span>Open workspace</span>
                      </Link>
                      <Link
                        href={`/app/${app.id}/gallery`}
                        className="flex-1 py-2 bg-bg-page text-primary rounded-lg text-center text-xs font-bold hover:bg-bg-card transition-all flex items-center justify-center gap-1.5 border border-divider active:scale-95"
                      >
                        <FaCompass size={11} />
                        <span>Gallery</span>
                      </Link>
                    </div>
                    <button
                      onClick={() => handleExportApp(app.id, app.name)}
                      className="w-full py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-center text-xs font-bold transition-all flex items-center justify-center gap-1.5 border border-primary/20 active:scale-95 cursor-pointer"
                    >
                      <FaRocket size={10} />
                      <span>Deploy as standalone app</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Templates : toute la carte est cliquable */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-base font-extrabold">Start from a template</h3>
          <p className="text-xs text-secondary-text">Pick one, then adjust the name, model and price.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {templates.map((temp) => (
            <button
              key={temp.id}
              type="button"
              onClick={() => openTemplateModal(temp)}
              className="group text-left bg-bg-card/40 border border-divider/40 hover:border-primary/50 hover:bg-bg-card p-5 rounded-xl flex flex-col justify-between gap-5 min-h-48 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <div className="space-y-3">
                <span className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <TemplateIcon id={temp.id} className="text-primary" />
                </span>
                <h4 className="text-sm font-extrabold">{temp.name}</h4>
                <p className="text-xs text-secondary-text leading-relaxed line-clamp-3">{temp.description}</p>
              </div>
              <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                Use this template
                <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  )}
</main>
