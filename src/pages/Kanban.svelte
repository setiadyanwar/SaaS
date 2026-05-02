<script>
  import { onMount } from "svelte";
  import { push } from "svelte-spa-router";
  import { auth } from "../stores/auth";
  import { tasksAPI } from "../lib/api";
  import DashboardLayout from "../components/DashboardLayout.svelte";

  let tasks = [];
  let loading = true;
  let error = null;

  const columns = [
    { id: "todo", title: "Todo" },
    { id: "in-progress", title: "In Progress" },
    { id: "review", title: "Review" },
    { id: "completed", title: "Done" },
  ];

  onMount(async () => {
    if (!$auth.isAuthenticated && !$auth.loading) {
      push("/login");
      return;
    }
    await loadTasks();
  });

  async function loadTasks() {
    try {
      loading = true;
      const response = await tasksAPI.getAll();
      tasks = response.data;
      loading = false;
    } catch (err) {
      console.error(err);
      error = "Failed to load missions.";
      // Immediately show fallback demo data
      tasks = [
        {
          id: 1,
          title: "Design System Migration",
          priority: "High",
          status: "todo",
          assignee: { name: "John Doe" },
        },
        {
          id: 2,
          title: "Floo Core Engine v2",
          priority: "Medium",
          status: "in-progress",
          assignee: { name: "Alice Smith" },
        },
        {
          id: 3,
          title: "API Documentation",
          priority: "Low",
          status: "review",
          assignee: { name: "Mark Wilson" },
        },
      ];
      loading = false;
    }
  }

  async function updateTaskStatus(taskId, newStatus) {
    try {
      tasks = tasks.map((t) =>
        t.id === taskId ? { ...t, status: newStatus } : t,
      );
      await tasksAPI.updateStatus(taskId, newStatus);
    } catch (err) {
      alert("Failed to update status.");
      await loadTasks();
    }
  }

  function getTasksByStatus(status) {
    return tasks.filter((t) => t.status === status);
  }

  function getPriorityStyle(p) {
    const priority = p?.toLowerCase() || "medium";
    if (priority === "high")
      return "bg-rose-50 text-rose-700 border-rose-100 ring-1 ring-rose-700/10";
    if (priority === "medium")
      return "bg-amber-50 text-amber-700 border-amber-100 ring-1 ring-amber-700/10";
    return "bg-emerald-50 text-emerald-700 border-emerald-100 ring-1 ring-emerald-700/10";
  }
</script>

<DashboardLayout>
  <div
    class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 animate-fade-in"
  >
    <div>
      <h1 class="text-3xl font-bold text-slate-900 tracking-tight mb-1.5">
        Floo Board
      </h1>
      <p class="text-sm text-slate-500 font-medium opacity-80">
        Manage and track your team's workflow in real-time.
      </p>
    </div>
    <div class="flex items-center gap-4">
      <div class="flex -space-x-2 items-center mr-2">
        <img
          src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop"
          class="w-9 h-9 rounded-full border-2 border-white object-cover shadow-sm"
          alt="U"
        />
        <img
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
          class="w-9 h-9 rounded-full border-2 border-white object-cover shadow-sm"
          alt="U"
        />
        <div
          class="w-9 h-9 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-400"
        >
          +2
        </div>
      </div>
      <button
        class="px-5 py-2.5 bg-blue-600 rounded-xl text-xs font-semibold text-white shadow-sm hover:bg-blue-700 transition-all"
      >
        New Column
      </button>
    </div>
  </div>

  {#if loading}
    <div class="flex flex-col items-center justify-center py-32 space-y-4">
      <div
        class="w-8 h-8 border-2 border-slate-200 border-t-blue-600 rounded-full animate-spin"
      ></div>
      <p class="text-[11px] font-bold uppercase tracking-widest text-slate-400">
        Syncing Board Data...
      </p>
    </div>
  {:else}
    <div
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full items-start"
    >
      {#each columns as column}
        <div class="flex flex-col" style="min-height: 500px;">
          <div class="flex items-center justify-between mb-5 px-1">
            <div class="flex items-center gap-2.5">
              <h3
                class="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none"
              >
                {column.title}
              </h3>
              <span
                class="px-2 py-0.5 rounded-full bg-slate-200/50 text-slate-500 text-[10px] font-bold"
              >
                {getTasksByStatus(column.id).length}
              </span>
            </div>
            <button
              class="w-7 h-7 flex items-center justify-center text-slate-300 hover:text-slate-900 transition-colors"
            >
              <i class="fas fa-ellipsis-h text-[10px]"></i>
            </button>
          </div>

          <div
            class="flex-1 bg-slate-50 rounded-2xl p-3 border border-slate-200/60 space-y-3"
          >
            {#each getTasksByStatus(column.id) as task}
              <div
                class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all duration-300 group hover:border-blue-300 hover:shadow-md cursor-pointer"
              >
                <div class="flex justify-between items-start mb-4">
                  <span
                    class="px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-tight {getPriorityStyle(
                      task.priority,
                    )}"
                  >
                    {task.priority || "Medium"}
                  </span>
                  {#if column.id !== "completed"}
                    <button
                      class="w-6 h-6 flex items-center justify-center text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded transition-all"
                      on:click|stopPropagation={() =>
                        updateTaskStatus(
                          task.id,
                          column.id === "todo"
                            ? "in-progress"
                            : column.id === "in-progress"
                              ? "review"
                              : "completed",
                        )}
                      title="Move forward"
                    >
                      <i class="fas fa-chevron-right text-[10px]"></i>
                    </button>
                  {/if}
                </div>

                <h4
                  class="text-sm font-bold text-slate-900 leading-snug mb-5 group-hover:text-blue-600 transition-colors"
                >
                  {task.title}
                </h4>

                <div
                  class="flex items-center justify-between pt-4 border-t border-slate-50"
                >
                  <div class="flex items-center gap-2">
                    <div
                      class="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center text-[10px] font-bold text-blue-600 uppercase"
                    >
                      {task.assignee?.name?.split(" ")[0][0] || "U"}
                    </div>
                    <span class="text-[10px] font-medium text-slate-400"
                      >{task.assignee?.name?.split(" ")[0]}</span
                    >
                  </div>
                  <div class="flex items-center gap-2.5 text-slate-300">
                    <div
                      class="flex items-center gap-1 text-[10px] font-semibold"
                    >
                      <i class="fas fa-comment text-[10px]"></i>
                      <span>0</span>
                    </div>
                  </div>
                </div>
              </div>
            {/each}

            <button
              class="w-full py-2.5 rounded-xl border border-dashed border-slate-300 text-slate-400 text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:border-blue-400 hover:text-blue-600 transition-all"
            >
              + Add Task
            </button>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</DashboardLayout>
