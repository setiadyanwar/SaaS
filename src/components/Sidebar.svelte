<script>
    import { link, push, location } from "svelte-spa-router";
    import { auth } from "../stores/auth";
    import { authAPI } from "../lib/api";

    export let isCollapsed = false;

    async function handleLogout() {
        try {
            await authAPI.logout();
            auth.clearUser();
            push("/login");
        } catch (err) {
            auth.clearUser();
            push("/login");
        }
    }

    const menuItems = [
        { href: "/dashboard", label: "Overview", icon: "fa-home" },
        { href: "/kanban", label: "Board", icon: "fa-columns" },
        { href: "/timeline", label: "Timeline", icon: "fa-stream" },
        { href: "/team", label: "Team", icon: "fa-users" },
        { href: "/projects", label: "Projects", icon: "fa-project-diagram" },
        { href: "/tasks", label: "Control", icon: "fa-bolt" },
    ];

    const secondaryItems = [
        { href: "/settings", label: "Settings", icon: "fa-cog" },
        { href: "#", label: "Support", icon: "fa-question-circle" },
    ];

    $: activePath = $location;
</script>

<aside
    class="fixed left-0 top-0 h-screen bg-white border-r border-slate-200/60 flex flex-col transition-all duration-500 z-[100] {isCollapsed
        ? 'w-20'
        : 'w-72'}"
>
    <!-- Sidebar Header (Logo) -->
    <div
        class="h-20 flex items-center px-6 mb-6 group cursor-pointer"
        on:click={() => push("/")}
    >
        <div
            class="w-10 h-10 min-w-[2.5rem] rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm ring-4 ring-blue-600/5 transition-all duration-500"
        >
            <i class="fas fa-layer-group text-sm"></i>
        </div>
        {#if !isCollapsed}
            <span
                class="ml-3.5 text-lg font-bold tracking-tight text-slate-900 animate-fade-in"
                >Floo</span
            >
        {/if}
    </div>

    <!-- Navigation Groups -->
    <div class="flex-1 px-3.5 space-y-7 overflow-y-auto hide-scrollbar">
        <div class="space-y-1">
            {#if !isCollapsed}
                <h3
                    class="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 opacity-80"
                >
                    Management
                </h3>
            {/if}
            {#each menuItems as item}
                <a
                    href={item.href}
                    use:link
                    class="flex items-center px-4 py-2.5 rounded-xl transition-all duration-300 group relative {activePath ===
                    item.href
                        ? 'bg-blue-50 text-blue-600 font-semibold'
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium'}"
                >
                    {#if activePath === item.href}
                        <div
                            class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-blue-600 rounded-r-full"
                        ></div>
                    {/if}
                    <div class="w-6 flex justify-center">
                        <i class="fas {item.icon} text-sm"></i>
                    </div>
                    {#if !isCollapsed}
                        <span class="ml-3 text-[13px] animate-fade-in"
                            >{item.label}</span
                        >
                    {/if}
                </a>
            {/each}
        </div>

        <div class="space-y-1">
            {#if !isCollapsed}
                <h3
                    class="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 opacity-80"
                >
                    Preferences
                </h3>
            {/if}
            {#each secondaryItems as item}
                <a
                    href={item.href}
                    use:link
                    class="flex items-center px-4 py-2.5 rounded-xl transition-all duration-300 group {activePath ===
                    item.href
                        ? 'bg-blue-50 text-blue-600 font-semibold'
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium'}"
                >
                    <div class="w-6 flex justify-center">
                        <i class="fas {item.icon} text-sm"></i>
                    </div>
                    {#if !isCollapsed}
                        <span class="ml-3 text-[13px] animate-fade-in"
                            >{item.label}</span
                        >
                    {/if}
                </a>
            {/each}
        </div>
    </div>

    <!-- Footer with Toggle -->
    <div class="p-4 mt-auto border-t border-slate-100/60 bg-slate-50/30">
        <button
            on:click={() => (isCollapsed = !isCollapsed)}
            class="w-full flex items-center justify-center py-2 text-slate-400 hover:text-slate-900 transition-colors"
            title={isCollapsed ? "Expand" : "Collapse"}
        >
            <i
                class="fas {isCollapsed
                    ? 'fa-chevron-right'
                    : 'fa-chevron-left'} text-[10px]"
            ></i>
        </button>
    </div>
</aside>

<style>
    .hide-scrollbar::-webkit-scrollbar {
        display: none;
    }
    .hide-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }
</style>
