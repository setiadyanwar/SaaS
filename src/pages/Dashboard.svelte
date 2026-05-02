<script>
  import { onMount } from "svelte";
  import { link, push } from "svelte-spa-router";
  import { auth } from "../stores/auth";
  import { dashboardAPI, workspaceAPI } from "../lib/api";
  import DashboardLayout from "../components/DashboardLayout.svelte";

  let dashboardData = null;
  let loading = true;
  let showWorkspaceModal = false;
  let workspaceName = "";
  let workspaceDescription = "";

  const stats = [
    {
      label: "Workspaces",
      key: "workspaces",
      icon: "fa-briefcase",
      color: "blue",
    },
    {
      label: "Active Projects",
      key: "projects",
      icon: "fa-project-diagram",
      color: "indigo",
    },
    {
      label: "Missions Completed",
      key: "tasks",
      icon: "fa-check-double",
      color: "emerald",
    },
    {
      label: "System Velocity",
      key: "completion_rate",
      icon: "fa-bolt",
      color: "amber",
      suffix: "%",
    },
  ];

  onMount(async () => {
    if (!$auth.isAuthenticated && !$auth.loading) {
      push("/login");
      return;
    }
    await loadDashboard();
  });

  async function loadDashboard() {
    try {
      loading = true;
      const response = await dashboardAPI.getSummary();
      dashboardData = response.data;
      loading = false;
    } catch (err) {
      console.error("Dashboard Sync Failed:", err);
      // Immediately show fallback demo data
      dashboardData = {
        summary: {
          workspaces: 4,
          projects: 12,
          tasks: 148,
          completion_rate: 85,
        },
        recent_tasks: [
          {
            id: 1,
            title: "Initial Brand Guidelines",
            project_name: "Floo Branding",
            status: "completed",
          },
          {
            id: 2,
            title: "Secure Auth Layer",
            project_name: "Floo Core",
            status: "in-progress",
          },
          {
            id: 3,
            title: "Cloud Deployment Strategy",
            project_name: "Infrastructure",
            status: "todo",
          },
        ],
      };
      loading = false;
    }
  }

  async function createWorkspace() {
    try {
      await workspaceAPI.create({
        name: workspaceName,
        description: workspaceDescription,
      });
      showWorkspaceModal = false;
      workspaceName = "";
      workspaceDescription = "";
      await loadDashboard();
    } catch (err) {
      alert("System failed to initialize workspace.");
    }
  }

  function getStatusStyle(status) {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-100 ring-1 ring-emerald-700/10";
      case "in-progress":
        return "bg-blue-50 text-blue-700 border-blue-100 ring-1 ring-blue-700/10";
      default:
        return "bg-slate-50 text-slate-600 border-slate-200 ring-1 ring-slate-600/5";
    }
  }
</script>

<DashboardLayout>
  {#if loading}
    <div class="flex flex-col items-center justify-center py-32 space-y-4">
      <div
        class="w-8 h-8 border-2 border-slate-200 border-t-blue-600 rounded-full animate-spin"
      ></div>
      <p class="text-[11px] font-bold uppercase tracking-widest text-slate-400">
        Syncing Floo Systems...
      </p>
    </div>
  {:else}
    <div
      class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 animate-fade-in"
    >
      <div>
        <h1 class="text-3xl font-bold text-slate-900 tracking-tight mb-1.5">
          Overview
        </h1>
        <p class="text-slate-500 text-sm font-medium opacity-80">
          Welcome back, {$auth.user?.name?.split(" ")[0]}. Workspace status is
          optimal.
        </p>
      </div>
      <div class="flex gap-3">
        <button
          class="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-[11px] font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all"
          >Analytics</button
        >
        <button
          on:click={() => (showWorkspaceModal = true)}
          class="px-4 py-2.5 bg-blue-600 rounded-xl text-[11px] font-bold uppercase tracking-widest text-white shadow-sm hover:bg-blue-700 hover:shadow-md transition-all"
          >New Workspace</button
        >
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      {#each stats as stat}
        <div
          class="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm group transition-all duration-300"
        >
          <div class="flex items-center justify-between mb-6">
            <div
              class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 border border-slate-100"
            >
              <i class="fas {stat.icon} text-sm"></i>
            </div>
            <span
              class="text-[10px] font-bold text-slate-400 uppercase tracking-widest"
              >{stat.label}</span
            >
          </div>
          <div class="flex items-baseline gap-1">
            <span class="text-3xl font-bold text-slate-900 tracking-tight"
              >{dashboardData?.summary?.[stat.key] || 0}{stat.suffix ||
                ""}</span
            >
          </div>
        </div>
      {/each}
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
      <div
        class="lg:col-span-2 bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
      >
        <div
          class="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-white"
        >
          <h3 class="text-lg font-bold text-slate-900 tracking-tight">
            Recent Activity Flow
          </h3>
          <a
            href="/kanban"
            use:link
            class="text-[10px] font-bold text-blue-600 uppercase tracking-widest hover:text-blue-700 transition-colors"
            >Mission Board <i class="fas fa-arrow-right ml-1"></i></a
          >
        </div>

        <div class="p-2">
          {#if dashboardData?.recent_tasks?.length > 0}
            <div class="space-y-1">
              {#each dashboardData.recent_tasks as task}
                <div
                  class="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer border border-transparent hover:border-slate-100"
                >
                  <div class="flex items-center gap-5">
                    <div
                      class="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all"
                    >
                      <i class="fas fa-bolt text-xs"></i>
                    </div>
                    <div>
                      <h4
                        class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"
                      >
                        {task.title}
                      </h4>
                      <div class="flex items-center gap-2 mt-1 opacity-60">
                        <p
                          class="text-[10px] text-slate-500 font-bold uppercase tracking-widest"
                        >
                          {task.project_name}
                        </p>
                        <span class="text-slate-300">•</span>
                        <p
                          class="text-[10px] text-slate-400 font-medium tracking-tight"
                        >
                          2H AGO
                        </p>
                      </div>
                    </div>
                  </div>
                  <span
                    class="px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight border {getStatusStyle(
                      task.status,
                    )}">{task.status}</span
                  >
                </div>
              {/each}
            </div>
          {:else}
            <div class="py-20 text-center">
              <div
                class="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto mb-5"
              >
                <i class="fas fa-inbox text-slate-200 text-xl"></i>
              </div>
              <p
                class="text-slate-400 font-bold uppercase tracking-widest text-[10px]"
              >
                No recent updates
              </p>
            </div>
          {/if}
        </div>
      </div>

      <div class="space-y-6">
        <div
          class="bg-blue-600 rounded-2xl p-8 text-white relative overflow-hidden shadow-sm"
        >
          <div
            class="absolute -right-16 -top-16 w-48 h-48 rounded-full"
            style="background: rgba(255,255,255,0.1); filter: blur(40px);"
          ></div>
          <h3 class="text-xl font-bold mb-3 relative z-10">Floo Pro Active</h3>
          <p
            class="text-blue-100 font-medium mb-8 relative z-10 leading-relaxed text-xs opacity-80"
          >
            Unified team collaboration, global Gantt charts, and neural
            automation rules.
          </p>
          <button
            class="w-full bg-white text-blue-600 py-3.5 rounded-xl font-bold text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm"
            >Manage Plan</button
          >
        </div>

        <div
          class="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-sm"
        >
          <h4
            class="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-8"
          >
            Workspace Health
          </h4>
          <div class="space-y-6">
            <div class="space-y-2">
              <div
                class="flex justify-between text-[10px] font-bold uppercase tracking-widest"
              >
                <span class="text-slate-500">Global Progress</span>
                <span class="text-slate-900">74%</span>
              </div>
              <div
                class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden"
              >
                <div class="h-full bg-blue-600 rounded-full" style="width: 74%;"></div>
              </div>
            </div>
            <div class="space-y-2">
              <div
                class="flex justify-between text-[10px] font-bold uppercase tracking-widest"
              >
                <span class="text-slate-500">System Velocity</span>
                <span class="text-emerald-500">Fast</span>
              </div>
              <div
                class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden"
              >
                <div class="h-full bg-emerald-500 rounded-full" style="width: 92%;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  {/if}

  {#if showWorkspaceModal}
    <div class="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <div
        role="presentation"
        class="absolute inset-0"
        style="background: rgba(15,23,42,0.3); backdrop-filter: blur(2px);"
        on:click={() => (showWorkspaceModal = false)}
      ></div>
      <div
        class="relative w-full max-w-lg bg-white rounded-2xl p-10 shadow-2xl animate-fade-in-up border border-slate-200"
      >
        <h3 class="text-2xl font-bold text-slate-900 tracking-tight mb-2">
          New Workspace
        </h3>
        <p class="text-sm text-slate-500 font-medium mb-8 opacity-80">
          Create a collaborative environment for your team.
        </p>
        <form on:submit|preventDefault={createWorkspace} class="space-y-6">
          <div class="space-y-1.5">
            <label
              for="ws-name"
              class="text-xs font-semibold text-slate-700 ml-0.5"
              >Workspace Name</label
            >
            <input
              id="ws-name"
              type="text"
              bind:value={workspaceName}
              placeholder="e.g. Apollo Creative"
              required
              class="block w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none font-medium"
            />
          </div>
          <div class="space-y-1.5">
            <label
              for="ws-desc"
              class="text-xs font-semibold text-slate-700 ml-0.5"
              >Description (Optional)</label
            >
            <textarea
              id="ws-desc"
              bind:value={workspaceDescription}
              placeholder="Brief description of the workspace goals..."
              rows="3"
              class="block w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-600 outline-none font-medium"
            ></textarea>
          </div>
          <div class="flex gap-3 pt-4">
            <button
              type="button"
              on:click={() => (showWorkspaceModal = false)}
              class="flex-1 py-3 rounded-xl font-bold text-[11px] uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-colors"
              >Cancel</button
            >
            <button
              type="submit"
              class="flex-[2] bg-blue-600 text-white rounded-xl font-bold text-[11px] uppercase tracking-widest shadow-sm hover:bg-blue-700 transition-all"
              >Create workspace</button
            >
          </div>
        </form>
      </div>
    </div>
  {/if}
</DashboardLayout>
