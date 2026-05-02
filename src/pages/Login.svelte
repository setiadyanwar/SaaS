<script>
  import { push, link } from "svelte-spa-router";
  import { auth } from "../stores/auth";
  import { authAPI } from "../lib/api";
  import Toast from "../components/Toast.svelte";

  let email = "";
  let password = "";
  let loading = false;
  let error = "";
  let showToast = false;
  let toastMessage = "";
  let toastType = "error";

  async function handleSubmit() {
    error = "";
    loading = true;

    try {
      const response = await authAPI.login(email, password);
      auth.setUser(response.data.user);
      push("/dashboard");
    } catch (err) {
      error = err.response?.data?.error || "Login failed";
      toastMessage = error;
      toastType = "error";
      showToast = true;
      loading = false;
    }
  }
</script>

<Toast bind:show={showToast} message={toastMessage} type={toastType} />

<div
  class="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden p-6"
>
  <!-- Subtle Background -->
  <div
    class="absolute inset-0 -z-10 bg-white"
    style="background: radial-gradient(125% 125% at 50% 10%, #fff 40%, #eff6ff 100%);"
  ></div>

  <div class="max-w-md w-full animate-fade-in-up">
    <div class="text-center mb-10">
      <div
        class="mx-auto w-16 h-16 rounded-[1.25rem] bg-blue-600 flex items-center justify-center text-white shadow-2xl shadow-blue-500/30 mb-8 cursor-pointer active:scale-95 transition-all"
        on:click={() => push("/")}
      >
        <i class="fas fa-layer-group text-2xl"></i>
      </div>
      <h2 class="text-4xl font-black text-slate-900 tracking-tight mb-3">
        Welcome back
      </h2>
      <p class="text-slate-500 font-medium">
        Elevate your team's performance today.
      </p>
    </div>

    <div
      class="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-black/5 border border-slate-100"
    >
      <form on:submit|preventDefault={handleSubmit} class="space-y-6">
        {#if error}
          <div
            class="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest text-center"
          >
            {error}
          </div>
        {/if}

        <div class="space-y-2">
          <label
            for="email"
            class="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1"
          >
            Work Email
          </label>
          <div class="relative group">
            <div
              class="absolute inset-y-0 left-0 pl-1 flex items-center pointer-events-none w-12 justify-center"
            >
              <i
                class="fas fa-envelope text-slate-300 transition-colors group-focus-within:text-blue-600"
              ></i>
            </div>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@company.com"
              required
              bind:value={email}
              class="input-ios pl-12"
            />
          </div>
        </div>

        <div class="space-y-2">
          <label
            for="password"
            class="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1"
          >
            Password
          </label>
          <div class="relative group">
            <div
              class="absolute inset-y-0 left-0 pl-1 flex items-center pointer-events-none w-12 justify-center"
            >
              <i
                class="fas fa-lock text-slate-300 transition-colors group-focus-within:text-blue-600"
              ></i>
            </div>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              bind:value={password}
              class="input-ios pl-12"
            />
          </div>
        </div>

        <div class="flex items-center justify-between pt-2">
          <div class="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
            />
            <label
              for="remember-me"
              class="ml-2 block text-xs font-bold text-slate-500"
            >
              Stay signed in
            </label>
          </div>
          <a
            href="#"
            class="text-xs font-bold text-blue-600 hover:text-blue-700"
          >
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          class="btn btn-primary w-full py-5 text-sm font-black shadow-xl shadow-blue-500/20 active:scale-[0.98] disabled:opacity-70"
        >
          {#if loading}
            <i class="fas fa-spinner fa-spin mr-2"></i> Signing in...
          {:else}
            Sign In
          {/if}
        </button>
      </form>

      <div class="mt-10 pt-8 border-t border-slate-100 text-center">
        <p class="text-sm text-slate-500 font-medium">
          New to TaskFlow?
          <a
            href="/register"
            use:link
            class="text-blue-600 font-black hover:underline underline-offset-4 ml-1"
          >
            Create account
          </a>
        </p>
      </div>
    </div>

    <div class="mt-10 text-center">
      <div
        class="inline-flex flex-col items-center bg-white/80 backdrop-blur shadow-sm rounded-3xl p-6 border border-slate-100"
      >
        <p
          class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2"
        >
          Internal Demo Access
        </p>
        <div class="flex items-center gap-3 text-sm font-bold text-slate-700">
          <span class="px-3 py-1 bg-slate-100 rounded-lg"
            >admin@taskflow.com</span
          >
          <span class="text-slate-300">/</span>
          <span class="px-3 py-1 bg-slate-100 rounded-lg">admin</span>
        </div>
      </div>
    </div>
  </div>
</div>
