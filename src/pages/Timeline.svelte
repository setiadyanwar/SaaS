<script>
    import { onMount } from "svelte";
    import { push } from "svelte-spa-router";
    import { auth } from "../stores/auth";
    import DashboardLayout from "../components/DashboardLayout.svelte";

    onMount(() => {
        if (!$auth.isAuthenticated && !$auth.loading) {
            push("/login");
        }
    });

    const timelineData = [
        {
            id: 1,
            project: "Floo Branding",
            tasks: [
                {
                    id: 101,
                    name: "Initial Research",
                    start: "2024-01-01",
                    end: "2024-01-05",
                    progress: 100,
                    color: "blue",
                },
                {
                    id: 102,
                    name: "Concept Design",
                    start: "2024-01-04",
                    end: "2024-01-12",
                    progress: 75,
                    color: "indigo",
                },
                {
                    id: 103,
                    name: "Client Feedback",
                    start: "2024-01-10",
                    end: "2024-01-15",
                    progress: 20,
                    color: "amber",
                },
            ],
        },
        {
            id: 2,
            project: "Alpha Mobile",
            tasks: [
                {
                    id: 201,
                    name: "UI Architecture",
                    start: "2024-01-03",
                    end: "2024-01-10",
                    progress: 90,
                    color: "emerald",
                },
                {
                    id: 202,
                    name: "API Integration",
                    start: "2024-01-08",
                    end: "2024-01-20",
                    progress: 40,
                    color: "rose",
                },
            ],
        },
    ];

    const days = Array.from({ length: 20 }, (_, i) => i + 1);

    function getWidth(start, end) {
        const s = parseInt(start.split("-")[2]);
        const e = parseInt(end.split("-")[2]);
        return (e - s + 1) * 40;
    }

    function getLeft(start) {
        const s = parseInt(start.split("-")[2]);
        return (s - 1) * 40;
    }
</script>

<DashboardLayout>
    <div
        class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 animate-fade-in"
    >
        <div>
            <h1 class="text-3xl font-bold text-slate-900 tracking-tight mb-1.5">
                Project Timeline
            </h1>
            <p class="text-sm text-slate-500 font-medium opacity-80">
                Visualize project schedules and manage dependencies.
            </p>
        </div>
        <div class="flex gap-3">
            <button
                class="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-[11px] font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all"
            >
                Export Data
            </button>
            <button
                class="px-4 py-2.5 bg-blue-600 rounded-xl text-[11px] font-bold uppercase tracking-widest text-white shadow-sm hover:bg-blue-700 transition-all"
            >
                Add Milestone
            </button>
        </div>
    </div>

    <div
        class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
    >
        <div class="flex border-b border-slate-100 bg-slate-50/50">
            <div class="w-64 p-5 border-r border-slate-100 shrink-0">
                <h3
                    class="text-[10px] font-bold text-slate-500 uppercase tracking-widest"
                >
                    Projects & Tasks
                </h3>
            </div>
            <div class="flex-1 overflow-x-auto hide-scrollbar flex">
                {#each days as day}
                    <div
                        class="w-10 min-w-[2.5rem] py-5 text-center border-r border-slate-100"
                    >
                        <span
                            class="text-[10px] font-bold text-slate-400 uppercase"
                            >{day}</span
                        >
                    </div>
                {/each}
            </div>
        </div>

        <div class="divide-y divide-slate-100">
            {#each timelineData as project}
                <div class="bg-slate-50/20">
                    <div class="flex items-center">
                        <div
                            class="w-64 p-5 border-r border-slate-100 shrink-0 flex items-center gap-3 bg-white"
                        >
                            <div
                                class="w-2 h-2 rounded-full bg-blue-500 shadow-sm"
                            ></div>
                            <span
                                class="text-xs font-bold text-slate-900 uppercase tracking-wide"
                                >{project.project}</span
                            >
                        </div>
                        <div class="flex-1 min-h-[60px] relative">
                            <div
                                class="absolute inset-0 flex pointer-events-none"
                            >
                                {#each days as _}
                                    <div
                                        class="w-10 border-r border-slate-100"
                                    ></div>
                                {/each}
                            </div>
                        </div>
                    </div>

                    {#each project.tasks as task}
                        <div class="flex items-center group">
                            <div
                                class="w-64 p-4 pl-10 border-r border-slate-100 shrink-0 bg-white group-hover:bg-slate-50 transition-colors"
                            >
                                <span
                                    class="text-[10px] font-semibold text-slate-500 uppercase tracking-widest group-hover:text-blue-600 transition-colors"
                                    >{task.name}</span
                                >
                            </div>
                            <div
                                class="flex-1 min-h-[48px] relative bg-white border-b border-slate-50"
                            >
                                <!-- Background Grid -->
                                <div
                                    class="absolute inset-0 flex pointer-events-none"
                                >
                                    {#each days as _}
                                        <div
                                            class="w-10 border-r border-slate-100/40"
                                        ></div>
                                    {/each}
                                </div>

                                <div
                                    class="absolute top-1/2 -translate-y-1/2 h-6 rounded-lg shadow-sm flex items-center px-3 cursor-pointer group/bar overflow-hidden ring-1 ring-inset {task.color ===
                                    'blue'
                                        ? 'bg-blue-100 border-blue-200 text-blue-700 ring-blue-700/5'
                                        : task.color === 'indigo'
                                          ? 'bg-indigo-100 border-indigo-200 text-indigo-700 ring-indigo-700/5'
                                          : task.color === 'amber'
                                            ? 'bg-amber-100 border-amber-200 text-amber-700 ring-amber-700/5'
                                            : task.color === 'emerald'
                                              ? 'bg-emerald-100 border-emerald-200 text-emerald-700 ring-emerald-700/5'
                                              : 'bg-rose-100 border-rose-200 text-rose-700 ring-rose-700/5'}"
                                    style="left: {getLeft(
                                        task.start,
                                    )}px; width: {getWidth(
                                        task.start,
                                        task.end,
                                    )}px;"
                                >
                                    <div
                                        class="absolute inset-y-0 left-0 bg-current opacity-10"
                                        style="width: {task.progress}%"
                                    ></div>
                                    <span
                                        class="text-[9px] font-bold uppercase tracking-tight truncate relative z-10"
                                        >{task.name}</span
                                    >
                                    <div
                                        class="ml-auto text-[9px] font-bold opacity-40 group-hover/bar:opacity-100 transition-opacity relative z-10"
                                    >
                                        {task.progress}%
                                    </div>
                                </div>
                            </div>
                        </div>
                    {/each}
                </div>
            {/each}
        </div>
    </div>
</DashboardLayout>

<style>
    .hide-scrollbar::-webkit-scrollbar {
        display: none;
    }
</style>
