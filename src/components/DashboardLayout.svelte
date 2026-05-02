<script>
    import { onMount, createEventDispatcher } from "svelte";
    import Sidebar from "./Sidebar.svelte";
    import { auth } from "../stores/auth";
    import { push, link, location } from "svelte-spa-router";
    import { authAPI } from "../lib/api";

    let isSidebarCollapsed = false;
    let showProfileMenu = false;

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

    const breadcrumbs = {
        "/dashboard": "Overview",
        "/kanban": "Board",
        "/timeline": "Timeline",
        "/team": "Team",
        "/projects": "Projects",
        "/tasks": "Mission Control",
        "/settings": "Account Settings",
    };

    $: currentRoute = $location;
    $: title = breadcrumbs[currentRoute] || "Floo App";
</script>

<div class="min-h-screen bg-white flex">
    <Sidebar bind:isCollapsed={isSidebarCollapsed} />

    <main
        class="flex-1 transition-all duration-500 min-w-0"
        style="margin-left: {isSidebarCollapsed ? '80px' : '288px'}"
    >
        <!-- Refined Top Header -->
        <header
            class="h-20 flex items-center justify-between px-8 bg-white border-b border-slate-100 sticky top-0 z-[50]"
        >
            <div class="flex items-center gap-6">
                <!-- Breadcrumbs -->
                <nav
                    class="flex items-center gap-2.5 text-[11px] font-semibold"
                >
                    <span class="text-slate-400 uppercase tracking-widest"
                        >Floo</span
                    >
                    <i class="fas fa-chevron-right text-[8px] text-slate-300"
                    ></i>
                    <span class="text-slate-900 uppercase tracking-wider"
                        >{title}</span
                    >
                </nav>

                <div class="h-4 w-[1px] bg-slate-100 hidden md:block"></div>

                <!-- Global Search -->
                <div class="relative hidden lg:block">
                    <i
                        class="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 text-xs"
                    ></i>
                    <input
                        type="text"
                        placeholder="Search mission control..."
                        class="pl-11 pr-6 py-2 bg-slate-50 border border-transparent focus:bg-white focus:border-slate-200 rounded-xl text-xs font-medium w-64 transition-all outline-none"
                    />
                </div>
            </div>

            <div class="flex items-center gap-6">
                <!-- Team Activity -->
                <div class="flex -space-x-1.5 items-center mr-2 hidden sm:flex">
                    <div
                        class="w-7 h-7 rounded-lg border-2 border-white bg-slate-50 text-[9px] font-bold text-slate-400 flex items-center justify-center"
                    >
                        JK
                    </div>
                    <div
                        class="w-7 h-7 rounded-lg border-2 border-white bg-blue-50 text-[9px] font-bold text-blue-600 flex items-center justify-center"
                    >
                        AS
                    </div>
                </div>

                <!-- Notification -->
                <button
                    class="relative w-9 h-9 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all"
                >
                    <i class="fas fa-bell text-sm"></i>
                    <span
                        class="absolute top-2 right-2 w-1.5 h-1.5 bg-rose-500 rounded-full border-2 border-white"
                    ></span>
                </button>

                <!-- Profile Dropdown -->
                <div class="relative">
                    <button
                        on:click={() => (showProfileMenu = !showProfileMenu)}
                        class="flex items-center gap-3 p-1.5 rounded-xl hover:bg-slate-50 transition-all border border-transparent active:border-slate-200"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
                            class="w-8 h-8 rounded-lg object-cover ring-2 ring-white shadow-sm"
                            alt="User"
                        />
                        <div class="hidden md:block text-left pr-2">
                            <p
                                class="text-xs font-bold text-slate-900 leading-none mb-1"
                            >
                                {$auth.user?.name || "Member"}
                            </p>
                            <p
                                class="text-[9px] font-semibold text-slate-400 uppercase tracking-widest leading-none"
                            >
                                Pro Account
                            </p>
                        </div>
                    </button>

                    {#if showProfileMenu}
                        <div
                            class="absolute right-0 mt-3 w-56 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-fade-in-up"
                        >
                            <div
                                class="p-5 border-b border-slate-50 bg-slate-50/30"
                            >
                                <p class="text-xs font-bold text-slate-900">
                                    {$auth.user?.email || "user@floo.app"}
                                </p>
                                <p
                                    class="text-[10px] text-slate-400 font-medium mt-1"
                                >
                                    Personal Workspace
                                </p>
                            </div>
                            <div class="p-2">
                                <a
                                    href="/settings"
                                    use:link
                                    class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[11px] font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all"
                                >
                                    <i
                                        class="fas fa-user-circle text-xs opacity-50"
                                    ></i> View Profile
                                </a>
                                <a
                                    href="/settings"
                                    use:link
                                    class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[11px] font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all"
                                >
                                    <i class="fas fa-cog text-xs opacity-50"
                                    ></i> Settings
                                </a>
                                <div
                                    class="my-1 border-t border-slate-50"
                                ></div>
                                <button
                                    on:click={handleLogout}
                                    class="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[11px] font-bold text-rose-500 hover:bg-rose-50 transition-all"
                                >
                                    <i
                                        class="fas fa-sign-out-alt text-xs opacity-50"
                                    ></i> Sign Out
                                </button>
                            </div>
                        </div>
                    {/if}
                </div>
            </div>
        </header>

        <!-- Dynamic Content -->
        <div class="p-8 pb-20">
            <slot />
        </div>
    </main>
</div>

{#if showProfileMenu}
    <div
        class="fixed inset-0 z-[40]"
        on:click={() => (showProfileMenu = false)}
    ></div>
{/if}
