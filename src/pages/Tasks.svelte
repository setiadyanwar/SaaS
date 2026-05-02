<script>
  import { onMount } from "svelte";
  import { push } from "svelte-spa-router";
  import { auth } from "../stores/auth";
  import DashboardNav from "../components/DashboardNav.svelte";

  onMount(() => {
    if (!$auth.isAuthenticated && !$auth.loading) {
      push("/login");
    }
  });
</script>

<div class="min-h-screen bg-slate-50">
  <DashboardNav />

  <main class="section-container py-16">
    <div class="max-w-4xl mx-auto text-center animate-fade-in-up">
      <div
        class="w-24 h-24 rounded-[2rem] bg-indigo-600 flex items-center justify-center text-white mx-auto mb-10 shadow-2xl shadow-indigo-500/20"
      >
        <i class="fas fa-bolt text-4xl"></i>
      </div>
      <h1 class="text-5xl font-black text-slate-900 tracking-tight mb-6">
        Mission Control
      </h1>
      <p
        class="text-xl text-slate-500 font-medium leading-relaxed mb-12 max-w-2xl mx-auto"
      >
        Your new command center for tasks. We're building a high-performance
        Kanban board with drag-and-drop, smart filters, and AI-powered task
        estimation.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          on:click={() => push("/dashboard")}
          class="btn btn-primary px-10"
        >
          Return to Overview
        </button>
        <button class="btn btn-secondary px-10"> Join Beta Testing </button>
      </div>
    </div>

    <!-- Task List Preview -->
    <div class="max-w-3xl mx-auto mt-24 space-y-6">
      {#each [{ title: "Develop API documentation for v2", tag: "Docs", color: "blue" }, { title: "Review pull requests for core module", tag: "Code", color: "emerald" }, { title: "Fix security vulnerability in auth", tag: "Security", color: "rose" }, { title: "Update dependencies to latest stable", tag: "Maintenance", color: "amber" }] as task}
        <div
          class="bg-white p-6 rounded-[2rem] border border-slate-100 flex items-center justify-between shadow-sm hover:shadow-xl transition-all duration-500 group cursor-pointer"
        >
          <div class="flex items-center gap-6">
            <div
              class="w-6 h-6 rounded-lg border-2 border-slate-200 group-hover:bg-blue-600 group-hover:border-blue-600 transition-colors"
            ></div>
            <div>
              <h4
                class="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors"
              >
                {task.title}
              </h4>
              <div class="flex gap-2 mt-1">
                <span
                  class="text-[10px] font-bold text-slate-400 uppercase tracking-widest"
                  >{task.tag}</span
                >
                <span class="text-[10px] font-bold text-slate-300">•</span>
                <span class="text-[10px] font-bold text-slate-300"
                  >Due today</span
                >
              </div>
            </div>
          </div>
          <div
            class="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-300"
          >
            <i class="fas fa-ellipsis-h text-xs"></i>
          </div>
        </div>
      {/each}
    </div>
  </main>
</div>
