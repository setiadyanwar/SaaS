<script>
  import { onMount } from "svelte";
  import { push } from "svelte-spa-router";
  import { auth } from "../stores/auth";
  import { projectsAPI } from "../lib/api";
  import DashboardLayout from "../components/DashboardLayout.svelte";

  let projects = [];
  let loading = true;
  let showCreateModal = false;
  let newProject = { name: "", description: "", category: "Productivity" };

  onMount(async () => {
    if (!$auth.isAuthenticated && !$auth.loading) {
      push("/login");
      return;
    }
    await loadProjects();
  });

  async function loadProjects() {
    try {
      loading = true;
      const response = await projectsAPI.getAll();
      projects =
        response.data.length > 0
          ? response.data
          : [
              {
                id: 1,
                name: "Floo Branding",
                description:
                  "Standardize our brand across all global platforms.",
                category: "Design",
                progress: 75,
                status: "Active",
              },
              {
                id: 2,
                name: "Alpha Core API",
                description:
                  "Internal infrastructure for high-performance data flow.",
                category: "Engineering",
                progress: 40,
                status: "Active",
              },
              {
                id: 3,
                name: "Project Delta",
                description:
                  "Strategic initiative for global system expansion.",
                category: "Business",
                progress: 10,
                status: "On Hold",
              },
            ];
      loading = false;
    } catch (err) {
      console.error(err);
      // Show fallback demo data on error
      projects = [
        {
          id: 1,
          name: "Floo Branding",
          description: "Standardize our brand across all global platforms.",
          category: "Design",
          progress: 75,
          status: "Active",
        },
        {
          id: 2,
          name: "Alpha Core API",
          description:
            "Internal infrastructure for high-performance data flow.",
          category: "Engineering",
          progress: 40,
          status: "Active",
        },
        {
          id: 3,
          name: "Project Delta",
          description: "Strategic initiative for global system expansion.",
          category: "Business",
          progress: 10,
          status: "On Hold",
        },
      ];
      loading = false;
    }
  }

  async function handleCreate() {
    showCreateModal = false;
  }

  function getStatusColor(status) {
    return status === "Active" ? "bg-blue-500" : "bg-amber-400";
  }
</script>

<DashboardLayout>
  <div
    class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 animate-fade-in"
  >
    <div>
      <h1 class="text-3xl font-bold text-slate-900 tracking-tight mb-1.5">
        Projects
      </h1>
      <p class="text-sm text-slate-500 font-medium opacity-80">
        Monitor your active initiatives and strategic milestones.
      </p>
    </div>
    <div class="flex gap-4">
      <button
        on:click={() => (showCreateModal = true)}
        class="px-5 py-2.5 bg-blue-600 rounded-xl text-xs font-semibold text-white shadow-sm hover:bg-blue-700 transition-all flex items-center gap-2"
      >
        <i class="fas fa-plus text-[10px]"></i>
        New Project
      </button>
    </div>
  </div>

  {#if loading}
    <div class="flex flex-col items-center justify-center py-32 space-y-4">
      <div
        class="w-8 h-8 border-2 border-slate-200 border-t-blue-600 rounded-full animate-spin"
      ></div>
      <p class="text-[11px] font-bold uppercase tracking-widest text-slate-400">
        Loading Projects...
      </p>
    </div>
  {:else}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each projects as project}
        <div
          class="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 hover:border-blue-300 transition-all duration-300 group flex flex-col h-full"
        >
          <div class="flex justify-between items-start mb-6">
            <span
              class="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-100 text-[10px] font-bold uppercase tracking-tight text-slate-500"
            >
              {project.category}
            </span>
            <div class="flex items-center gap-2">
              <div
                class="w-1.5 h-1.5 rounded-full {getStatusColor(
                  project.status,
                )}"
              ></div>
              <span
                class="text-[10px] font-bold uppercase tracking-widest text-slate-400"
                >{project.status}</span
              >
            </div>
          </div>

          <h3
            class="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors"
          >
            {project.name}
          </h3>
          <p
            class="text-xs text-slate-500 font-medium leading-relaxed mb-8 flex-1"
          >
            {project.description}
          </p>

          <div class="space-y-3 pt-6 border-t border-slate-50">
            <div
              class="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest"
            >
              <span class="text-slate-400">Progress</span>
              <span class="text-slate-900 font-bold">{project.progress}%</span>
            </div>
            <div class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                class="h-full bg-blue-600 rounded-full transition-all duration-1000"
                style="width: {project.progress}%"
              ></div>
            </div>
          </div>

          <div class="mt-6 flex items-center justify-between">
            <div class="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=64&h=64&fit=crop"
                class="w-7 h-7 rounded-lg border-2 border-white object-cover shadow-sm"
                alt="U"
              />
              <img
                src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=64&h=64&fit=crop"
                class="w-7 h-7 rounded-lg border-2 border-white object-cover shadow-sm"
                alt="U"
              />
            </div>
            <button
              class="text-[10px] font-bold uppercase tracking-widest text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1"
            >
              View Details <i class="fas fa-arrow-right text-[8px]"></i>
            </button>
          </div>
        </div>
      {/each}

      <button
        on:click={() => (showCreateModal = true)}
        class="bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 hover:bg-white hover:border-blue-400 group transition-all min-h-[300px]"
      >
        <div
          class="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-300 group-hover:text-blue-500 group-hover:scale-110 transition-all mb-4"
        >
          <i class="fas fa-plus text-sm"></i>
        </div>
        <span
          class="text-[11px] font-bold text-slate-400 uppercase tracking-widest"
          >New Project</span
        >
      </button>
    </div>
  {/if}

  {#if showCreateModal}
    <div class="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <div
        class="absolute inset-0"
        style="background: rgba(15,23,42,0.3); backdrop-filter: blur(2px);"
        on:click={() => (showCreateModal = false)}
      ></div>
      <div
        class="relative w-full max-w-md bg-white rounded-2xl p-10 border border-slate-200 shadow-2xl animate-fade-in-up"
      >
        <h3 class="text-xl font-bold text-slate-900 mb-2 tracking-tight">
          Create project
        </h3>
        <p class="text-sm text-slate-500 font-medium mb-8">
          Start an initiative for your team.
        </p>
        <div class="space-y-5">
          <div class="space-y-1.5">
            <label
              for="name"
              class="text-xs font-semibold text-slate-700 ml-0.5"
              >Project identifier</label
            >
            <input
              id="name"
              type="text"
              bind:value={newProject.name}
              placeholder="e.g. Brand Design"
              class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none font-medium transition-all"
            />
          </div>
          <div class="space-y-1.5">
            <label
              for="desc"
              class="text-xs font-semibold text-slate-700 ml-0.5"
              >Focus area</label
            >
            <textarea
              id="desc"
              bind:value={newProject.description}
              rows="3"
              placeholder="Describe the goal..."
              class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-600 outline-none font-medium transition-all"
            ></textarea>
          </div>
          <div class="flex gap-3 pt-4">
            <button
              on:click={() => (showCreateModal = false)}
              class="flex-1 py-2.5 font-bold text-[11px] uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors"
              >Cancel</button
            >
            <button
              on:click={handleCreate}
              class="flex-[2] py-2.5 bg-blue-600 text-white rounded-xl font-bold text-[11px] uppercase tracking-widest shadow-sm hover:shadow-md transition-all"
              >Launch Project</button
            >
          </div>
        </div>
      </div>
    </div>
  {/if}
</DashboardLayout>
