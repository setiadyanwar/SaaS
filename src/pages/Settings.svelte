<script>
  import { onMount } from "svelte";
  import { push } from "svelte-spa-router";
  import { auth } from "../stores/auth";
  import { usersAPI } from "../lib/api";
  import DashboardLayout from "../components/DashboardLayout.svelte";

  let user = {
    name: $auth.user?.name || "",
    email: $auth.user?.email || "",
    bio: "Product Designer at Floo Corp.",
    location: "Jakarta, Indonesia",
  };

  let loading = false;
  let success = false;

  async function handleUpdateProfile() {
    loading = true;
    try {
      setTimeout(() => {
        loading = false;
        success = true;
        setTimeout(() => (success = false), 3000);
      }, 1000);
    } catch (err) {
      alert("System sync error.");
      loading = false;
    }
  }
</script>

<DashboardLayout>
  <div class="max-w-4xl animate-fade-in">
    <div class="mb-10">
      <h1 class="text-3xl font-bold text-slate-900 tracking-tight mb-1.5">
        Account Settings
      </h1>
      <p class="text-sm text-slate-500 font-medium opacity-80">
        Update your profile, security, and workspace preferences.
      </p>
    </div>

    <div class="space-y-8">
      <!-- Profile Section -->
      <section
        class="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-sm"
      >
        <div
          class="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100"
        >
          <div class="relative group">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop"
              class="w-20 h-20 rounded-2xl object-cover ring-4 ring-white shadow-sm"
              alt="Profile"
            />
            <button
              class="absolute inset-0 bg-slate-900/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
            >
              <i class="fas fa-camera text-sm"></i>
            </button>
          </div>
          <div>
            <h3 class="text-lg font-bold text-slate-900 mb-1">
              Public Profile
            </h3>
            <p
              class="text-[11px] font-semibold text-slate-400 uppercase tracking-widest leading-relaxed"
            >
              Visible to all members of your workspace.
            </p>
          </div>
        </div>

        <form on:submit|preventDefault={handleUpdateProfile} class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-1.5">
              <label
                class="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-0.5"
                >Full Name</label
              >
              <input
                type="text"
                bind:value={user.name}
                class="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none font-medium"
              />
            </div>
            <div class="space-y-1.5">
              <label
                class="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-0.5"
                >Email Address</label
              >
              <input
                type="email"
                bind:value={user.email}
                class="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-100 text-slate-400 cursor-not-allowed outline-none font-medium"
                disabled
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label
              class="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-0.5"
              >Bio</label
            >
            <textarea
              bind:value={user.bio}
              rows="3"
              class="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-600 outline-none font-medium transition-all"
            ></textarea>
          </div>

          <div class="flex items-center justify-between pt-4">
            <div
              class="text-[10px] font-bold text-emerald-600 uppercase tracking-widest transition-opacity {success
                ? 'opacity-100'
                : 'opacity-0'}"
            >
              <i class="fas fa-check-circle mr-1.5"></i> Changes saved
            </div>
            <button
              type="submit"
              class="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-[11px] uppercase tracking-widest shadow-sm hover:bg-blue-700 transition-all flex items-center gap-2"
            >
              {#if loading}
                <i class="fas fa-circle-notch animate-spin"></i>
              {/if}
              Save Updates
            </button>
          </div>
        </form>
      </section>

      <!-- Security Section -->
      <section
        class="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-sm"
      >
        <h3 class="text-lg font-bold text-slate-900 mb-6">Security & Access</h3>
        <div class="space-y-3">
          <div
            class="flex items-center justify-between p-5 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group cursor-pointer"
          >
            <div class="flex items-center gap-4">
              <div
                class="w-10 h-10 bg-indigo-50 text-indigo-500 rounded-xl flex items-center justify-center border border-indigo-100"
              >
                <i class="fas fa-key text-sm"></i>
              </div>
              <div>
                <h4
                  class="text-xs font-bold text-slate-900 uppercase tracking-widest"
                >
                  Change Password
                </h4>
                <p class="text-[10px] font-medium text-slate-400">
                  Manage your system credentials.
                </p>
              </div>
            </div>
            <button
              class="text-slate-300 group-hover:text-blue-600 transition-colors"
            >
              <i class="fas fa-chevron-right text-xs"></i>
            </button>
          </div>

          <div
            class="flex items-center justify-between p-5 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group cursor-pointer"
          >
            <div class="flex items-center gap-4">
              <div
                class="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center border border-amber-100"
              >
                <i class="fas fa-shield-alt text-sm"></i>
              </div>
              <div>
                <h4
                  class="text-xs font-bold text-slate-900 uppercase tracking-widest"
                >
                  Two-Factor Auth
                </h4>
                <p class="text-[10px] font-medium text-slate-400">
                  Add an extra layer of security.
                </p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <span
                class="text-[9px] font-bold uppercase text-slate-300 tracking-widest"
                >Disabled</span
              >
              <button
                class="w-10 h-5 bg-slate-200 rounded-full relative transition-colors p-1"
              >
                <div
                  class="w-3 h-3 bg-white rounded-full transition-transform"
                ></div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Danger Zone -->
      <section
        class="p-8 border border-dashed border-rose-200 bg-rose-50/20 rounded-2xl"
      >
        <div
          class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <h3
              class="text-xs font-bold text-rose-600 mb-1 uppercase tracking-widest"
            >
              Delete workspace
            </h3>
            <p
              class="text-[11px] text-rose-400 font-medium leading-relaxed max-w-md"
            >
              Permanently delete your workspace and all associated data. This
              action is irreversible and will purge all projects.
            </p>
          </div>
          <button
            class="shrink-0 px-6 py-2.5 bg-white border border-rose-200 text-rose-600 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all shadow-sm"
          >
            Delete Account
          </button>
        </div>
      </section>
    </div>
  </div>
</DashboardLayout>
