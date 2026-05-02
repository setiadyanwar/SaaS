<script>
  import { link } from "svelte-spa-router";
  import LandingNav from "../components/LandingNav.svelte";

  const features = [
    {
      title: "Real-time Collaboration",
      description:
        "Work with your team in real-time. Changes are synced instantly across all devices.",
      icon: "fa-users-viewfinder",
    },
    {
      title: "Advanced Task Tracking",
      description:
        "Keep track of every detail. Custom fields, tags, and status workflows built for scale.",
      icon: "fa-chart-pie",
    },
    {
      title: "Enterprise Workspaces",
      description:
        "Separate your projects into secure, logical workspaces for different teams or clients.",
      icon: "fa-building-shield",
    },
  ];

  const companies = ["Amazon", "Microsoft", "Google", "Netflix", "Meta"];

  // Scroll reveal action
  function revealAction(node) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            node.classList.add("visible");
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.1 },
    );

    observer.observe(node);
    return {
      destroy() {
        observer.unobserve(node);
      },
    };
  }
</script>

<div class="min-h-screen selection:bg-blue-100">
  <LandingNav />

  <!-- Hero Section -->
  <header class="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
    <!-- Hero Background Ecosystem -->
    <div class="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
      <!-- Dot Grid Base -->
      <div class="absolute inset-0 bg-data-flow opacity-60"></div>

      <!-- Data Tracks & Pulses (Abu-abu Aliran Data) -->
      <div class="absolute inset-0">
        <div class="data-line-h top-[25%]">
          <div class="data-pulse-h" style="animation-delay: 0s;"></div>
        </div>
        <div class="data-line-h top-[45%]">
          <div class="data-pulse-h" style="animation-delay: 2s;"></div>
        </div>
        <div class="data-line-h top-[75%]">
          <div class="data-pulse-h" style="animation-delay: 1s;"></div>
        </div>

        <div class="data-line-v left-[15%]">
          <div class="data-pulse-v" style="animation-delay: 0.5s;"></div>
        </div>
        <div class="data-line-v left-[50%]">
          <div class="data-pulse-v" style="animation-delay: 1.5s;"></div>
        </div>
        <div class="data-line-v left-[85%]">
          <div class="data-pulse-v" style="animation-delay: 2.5s;"></div>
        </div>
      </div>

      <!-- Geometric Diamonds (Belah Ketupat - Primary Soft) -->
      <div class="absolute inset-0">
        <div
          class="geo-diamond w-72 h-72 -top-10 -left-10"
          style="animation-delay: 0s;"
        ></div>
        <div
          class="geo-diamond top-1/4 -right-24 -translate-y-12"
          style="width: 38rem; height: 38rem; animation-delay: -5s;"
        ></div>
        <div
          class="geo-diamond w-56 h-56 bottom-[15%] left-[5%]"
          style="animation-delay: -10s;"
        ></div>
      </div>

      <!-- Luminous Atmosphere -->
      <div
        class="section-glow top-1/2 left-0 -translate-y-1/2 opacity-70"
      ></div>
    </div>

    <div class="section-container">
      <div class="text-center animate-fade-in-up mb-20">
        <span
          class="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] bg-white text-slate-500 mb-8 border border-slate-200 shadow-sm"
        >
          Elevate Your Team's Productivity
        </span>
        <h1
          class="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-8 tracking-tight"
        >
          Master your workflow. <br />
          <span class="text-blue-600">Without the noise.</span>
        </h1>
        <p
          class="text-lg lg:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12 font-normal opacity-80"
        >
          Floo is the clean, high-performance project management platform built
          for modern teams that move fast and demand clarity.
        </p>
        <div
          class="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="/register"
            use:link
            class="btn btn-primary text-sm px-8 py-4"
          >
            Get Started Free
          </a>
          <a href="#features" class="btn btn-secondary text-sm px-8 py-4">
            See how it works
          </a>
        </div>
      </div>

      <!-- Sophisticated Kanban Illustration -->
      <div
        class="relative max-w-6xl mx-auto group animate-fade-in-up"
        style="animation-delay: 0.2s"
      >
        <div
          class="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-[3rem] blur-3xl opacity-50"
        ></div>
        <div
          class="relative glass rounded-[2.5rem] border border-slate-200/60 overflow-hidden"
          style="box-shadow: 0 32px 64px -16px rgba(0,0,0,0.08);"
        >
          <!-- Browser Bar -->
          <div
            class="px-6 py-4 bg-white/50 border-b border-slate-200/60 flex items-center justify-between"
          >
            <div class="flex gap-2">
              <div class="w-3 h-3 rounded-full bg-slate-200"></div>
              <div class="w-3 h-3 rounded-full bg-slate-200"></div>
              <div class="w-3 h-3 rounded-full bg-slate-200"></div>
            </div>
            <div
              class="bg-slate-100/50 rounded-lg px-4 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest"
            >
              floo.app/workspaces/project-delta
            </div>
            <div class="w-20"></div>
          </div>

          <!-- Animated Kanban Board -->
          <div
            class="kanban-board bg-white/30 p-8 gap-8 relative"
            style="height: 500px;"
          >
            <!-- Custom Cursor -->
            <div class="kanban-cursor text-slate-900">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                class="drop-shadow-lg"
              >
                <path
                  d="M5.65376 12.3822L15.3991 21.0211C15.6074 21.2057 15.9151 21.1022 15.9831 20.8256L19.2139 7.73719C19.282 7.4604 19.0538 7.2185 18.7831 7.27376L5.83021 9.91694C5.55947 9.97217 5.48006 10.3204 5.68834 10.5051L5.65376 12.3822Z"
                  stroke="white"
                  stroke-width="2"
                />
              </svg>
              <div
                class="ml-4 -mt-2 px-3 py-1 bg-blue-600 text-[10px] text-white font-bold rounded-full shadow-lg whitespace-nowrap"
              >
                Mitchell Admin
              </div>
            </div>

            <!-- Backlog -->
            <div class="kanban-col bg-blue-50/50">
              <div class="flex items-center justify-between mb-6">
                <span
                  class="text-[10px] font-black uppercase tracking-widest text-blue-500"
                  >Backlog</span
                >
                <span
                  class="w-5 h-5 rounded bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600"
                  >3</span
                >
              </div>

              <!-- Card 1: Will move to Active -->
              <div class="kanban-card animate-drag-card-1">
                <div class="flex gap-1.5 mb-3">
                  <span
                    class="px-2 py-0.5 rounded text-[8px] font-bold bg-blue-50 text-blue-500 uppercase tracking-wider"
                    >Feature</span
                  >
                </div>
                <h5
                  class="text-[11px] font-semibold text-slate-700 leading-tight mb-3"
                >
                  Authentication Revamp
                </h5>
                <div class="flex justify-between items-center mt-2">
                  <div class="flex -space-x-2">
                    <img
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=64&h=64&fit=crop&crop=faces"
                      alt="Avatar"
                      class="w-5 h-5 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces"
                      alt="Avatar"
                      class="w-5 h-5 rounded-full border-2 border-white object-cover"
                    />
                  </div>
                </div>
              </div>

              <div class="animate-backlog-rise">
                <div class="kanban-card">
                  <div class="flex gap-1.5 mb-3">
                    <span
                      class="px-2 py-0.5 rounded text-[8px] font-bold bg-rose-50 text-rose-500 uppercase tracking-wider"
                      >Bug</span
                    >
                  </div>
                  <h5
                    class="text-[11px] font-semibold text-slate-700 leading-tight mb-3"
                  >
                    Mobile Navigation Fix
                  </h5>
                  <div class="flex justify-between items-center mt-2">
                    <img
                      src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=64&h=64&fit=crop&crop=faces"
                      alt="Avatar"
                      class="w-5 h-5 rounded-full border-2 border-white object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- In Progress -->
            <div class="kanban-col bg-amber-50/50 relative">
              <div class="flex items-center justify-between mb-6">
                <span
                  class="text-[10px] font-black uppercase tracking-widest text-amber-600"
                  >Active</span
                >
                <span
                  class="w-5 h-5 rounded bg-amber-100 flex items-center justify-center text-[10px] font-bold text-amber-600"
                  >2</span
                >
              </div>

              <!-- Card 2: Will move to Done -->
              <div class="kanban-card animate-drag-card-2">
                <div class="flex gap-1.5 mb-3">
                  <span
                    class="px-2 py-0.5 rounded text-[8px] font-bold bg-indigo-50 text-indigo-500 uppercase tracking-wider"
                    >Design</span
                  >
                </div>
                <h5
                  class="text-[11px] font-bold text-slate-900 leading-tight mb-3"
                >
                  Glassmorphism UI Kit
                </h5>
                <div class="flex justify-between items-center mt-2">
                  <img
                    src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=64&h=64&fit=crop&crop=faces"
                    alt="MA"
                    class="w-5 h-5 rounded-full border-2 border-white object-cover shadow-sm"
                  />
                </div>
              </div>

              <div class="animate-active-rise">
                <div class="kanban-card">
                  <div class="flex gap-1.5 mb-3">
                    <span
                      class="px-2 py-0.5 rounded text-[8px] font-bold bg-emerald-50 text-emerald-500 uppercase tracking-wider"
                      >Task</span
                    >
                  </div>
                  <h5
                    class="text-[11px] font-semibold text-slate-700 leading-tight mb-3"
                  >
                    SawitDB Integration
                  </h5>
                  <div class="flex justify-between items-center mt-2">
                    <div
                      class="w-5 h-5 rounded-full bg-slate-200 border-2 border-white"
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Done -->
            <div class="kanban-col hidden md:flex bg-emerald-50/50">
              <div class="flex items-center justify-between mb-6">
                <span
                  class="text-[10px] font-black uppercase tracking-widest text-emerald-600"
                  >Done</span
                >
                <span
                  class="w-5 h-5 rounded bg-emerald-100 flex items-center justify-center text-[10px] font-bold text-emerald-600"
                  >12</span
                >
              </div>

              <div class="kanban-card">
                <div class="flex gap-1.5 mb-3">
                  <span
                    class="px-2 py-0.5 rounded text-[8px] font-bold bg-slate-100 text-slate-500 uppercase tracking-wider"
                    >Docs</span
                  >
                </div>
                <h5
                  class="text-[11px] font-semibold text-slate-400 leading-tight mb-3 line-through"
                >
                  API Reference v1
                </h5>
                <div class="flex justify-between items-center mt-2">
                  <div
                    class="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[8px]"
                  >
                    <i class="fas fa-check"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- Trust Section (Methodology Anchor) -->
  <section
    id="method"
    class="py-20 border-y border-slate-100 bg-slate-50/50 reveal scroll-mt-32"
    use:revealAction
  >
    <div class="section-container">
      <p
        class="text-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-12"
      >
        Trusted by high-performance teams worldwide
      </p>
      <div
        class="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-40 grayscale"
      >
        {#each companies as company}
          <span class="text-xl lg:text-2xl font-black tracking-tighter"
            >{company}</span
          >
        {/each}
      </div>
    </div>
  </section>

  <!-- Features Section -->
  <section
    id="features"
    class="py-24 lg:py-48 relative overflow-hidden scroll-mt-32"
  >
    <div class="section-container">
      <div class="text-center mb-24 reveal" use:revealAction>
        <h2
          class="text-xs font-black text-blue-600 uppercase tracking-[0.3em] mb-4"
        >
          Capabilities
        </h2>
        <h3
          class="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight"
        >
          Everything you need to ship products at scale
        </h3>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        {#each features as feature, i}
          <div
            class="group p-10 lg:p-14 bg-white rounded-[2.5rem] border border-slate-100 hover:bg-blue-50/50 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-500 reveal"
            use:revealAction
            style="animation-delay: {i * 0.1}s"
          >
            <div
              class="w-12 h-12 rounded-[14px] bg-slate-50 flex items-center justify-center mb-10 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500"
            >
              <i class="fas {feature.icon} text-lg"></i>
            </div>
            <h4 class="text-xl lg:text-2xl font-bold text-slate-900 mb-4">
              {feature.title}
            </h4>
            <p class="text-slate-500 font-normal leading-relaxed opacity-70">
              {feature.description}
            </p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- CTA Section (Pricing Anchor) -->
  <section
    id="pricing"
    class="py-16 lg:py-32 section-container reveal scroll-mt-32"
    use:revealAction
  >
    <div
      class="bg-[#0b0f19] rounded-[2rem] p-10 lg:p-16 text-center relative overflow-hidden border border-slate-800 shadow-xl"
    >
      <!-- Refined Grid Pattern -->
      <div
        class="absolute inset-0 -z-10 bg-grid-slate opacity-[0.03] invert"
      ></div>

      <!-- Top Shimmer Line -->
      <div
        class="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"
      ></div>

      <div class="relative z-10 max-w-2xl mx-auto">
        <span
          class="inline-flex items-center px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest bg-blue-500/10 text-blue-400 mb-6 border border-blue-500/20"
        >
          Scale your impact
        </span>
        <h2
          class="text-3xl lg:text-5xl font-bold text-white leading-tight mb-6 tracking-tight"
        >
          Build better products, <br class="hidden lg:block" />
          <span class="text-blue-500">faster than ever.</span>
        </h2>
        <p
          class="text-slate-400 text-base lg:text-lg mb-10 font-normal max-w-lg mx-auto leading-relaxed opacity-70"
        >
          Standardize your team's process and ship higher quality work with
          Floo's advanced engine.
        </p>
        <div
          class="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="/register"
            use:link
            class="btn btn-primary px-10 py-4 shadow-xl shadow-blue-600/10"
          >
            Get Started Free
          </a>
          <button
            class="text-slate-300 font-bold text-sm hover:text-white transition-all flex items-center gap-2 group"
          >
            Schedule a Demo
            <i
              class="fas fa-arrow-right text-[10px] transform group-hover:translate-x-1 transition-transform"
            ></i>
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- Simple Footer -->
  <footer class="py-20 border-t border-slate-100">
    <div
      class="section-container flex flex-col md:flex-row justify-between items-center gap-10"
    >
      <div class="flex items-center gap-3">
        <div
          class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white"
        >
          <i class="fas fa-layer-group text-xs"></i>
        </div>
        <span
          class="text-xl font-bold tracking-tighter uppercase text-slate-900"
          >Floo</span
        >
      </div>

      <div class="flex gap-10 text-sm font-semibold text-slate-400">
        <a href="#features" class="hover:text-slate-900 transition-colors"
          >Features</a
        >
        <a href="#method" class="hover:text-slate-900 transition-colors"
          >Method</a
        >
        <a href="#pricing" class="hover:text-slate-900 transition-colors"
          >Pricing</a
        >
      </div>

      <p class="text-slate-400 text-xs font-medium italic">
        © 2026 Floo. All rights reserved.
      </p>
    </div>
  </footer>
</div>
