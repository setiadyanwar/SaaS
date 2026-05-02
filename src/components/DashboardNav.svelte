<script>
  import { link, push } from "svelte-spa-router";
  import { auth } from "../stores/auth";
  import { authAPI } from "../lib/api";

  let showProfileMenu = false;

  async function handleLogout() {
    try {
      await authAPI.logout();
      auth.clearUser();
      push("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      // Still clear local state
      auth.clearUser();
      push("/login");
    }
  }

  const links = [
    { href: "/dashboard", label: "Overview", icon: "fa-home" },
    { href: "/projects", label: "Projects", icon: "fa-project-diagram" },
    { href: "/tasks", label: "Tasks", icon: "fa-tasks" },
    { href: "/settings", label: "Settings", icon: "fa-cog" },
  ];
</script>

<nav
  class="sticky top-0 z-[150] bg-white/70 backdrop-blur-xl border-b border-slate-100"
>
  <div class="section-container">
    <div class="flex items-center justify-between h-20">
      <!-- Logo -->
      <div class="flex items-center gap-12">
        <div
          class="flex items-center gap-3 cursor-pointer group"
          on:click={() => push("/dashboard")}
        >
          <div
            class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-all duration-500"
          >
            <i class="fas fa-layer-group"></i>
          </div>
          <span
            class="text-2xl font-black tracking-tighter uppercase text-slate-900 hidden sm:block"
            >Flow</span
          >
        </div>

        <!-- Desktop Nav -->
        <div class="hidden lg:flex items-center gap-2">
          {#each links as link_item}
            <a
              href={link_item.href}
              use:link
              class="px-5 py-2.5 rounded-xl text-sm font-black text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-all uppercase tracking-widest"
            >
              {link_item.label}
            </a>
          {/each}
        </div>
      </div>

      <!-- Right Side -->
      <div class="flex items-center gap-6">
        <button
          class="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
        >
          <i class="fas fa-bell"></i>
        </button>

        <!-- Profile -->
        <div class="relative">
          <button
            on:click={() => (showProfileMenu = !showProfileMenu)}
            class="flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-blue-200 transition-all group"
          >
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=faces"
              alt="Profile"
              class="w-10 h-10 rounded-xl object-cover shadow-lg shadow-blue-500/10"
            />
            <div class="hidden md:block text-left">
              <p
                class="text-xs font-black text-slate-900 uppercase tracking-widest"
              >
                {$auth.user?.name?.split(" ")[0]}
              </p>
              <p class="text-[10px] font-bold text-slate-400">Personal Plan</p>
            </div>
            <i
              class="fas fa-chevron-down text-[10px] text-slate-300 group-hover:text-blue-600 transition-colors"
            ></i>
          </button>

          {#if showProfileMenu}
            <div
              class="absolute right-0 mt-4 w-60 bg-white rounded-3xl border border-slate-100 shadow-2xl p-2 animate-fade-in-up"
            >
              <div class="p-4 border-b border-slate-50 mb-2">
                <p
                  class="text-xs font-black text-slate-400 uppercase tracking-widest mb-1"
                >
                  Signed in as
                </p>
                <p class="text-sm font-bold text-slate-900 truncate">
                  {$auth.user?.email}
                </p>
              </div>
              <button
                on:click={() => push("/settings")}
                class="w-full text-left px-4 py-3 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors flex items-center gap-3"
              >
                <i class="fas fa-user-circle"></i> Profile Settings
              </button>
              <button
                on:click={handleLogout}
                class="w-full text-left px-4 py-3 rounded-2xl text-sm font-bold text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-3"
              >
                <i class="fas fa-sign-out-alt"></i> Sign Out
              </button>
            </div>
          {/if}
        </div>
      </div>
    </div>
  </div>
</nav>

{#if showProfileMenu}
  <div
    class="fixed inset-0 z-[140]"
    on:click={() => (showProfileMenu = false)}
  ></div>
{/if}
