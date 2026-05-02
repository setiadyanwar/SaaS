<script>
  import { push, link } from "svelte-spa-router";
  import { auth } from "../stores/auth";
  import { authAPI } from "../lib/api";
  import Toast from "../components/Toast.svelte";

  let name = "";
  let email = "";
  let password = "";
  let confirmPassword = "";
  let loading = false;
  let error = "";
  let showToast = false;
  let toastMessage = "";
  let toastType = "error";

  async function handleSubmit() {
    error = "";

    if (password !== confirmPassword) {
      error = "Passwords do not match";
      toastMessage = error;
      toastType = "error";
      showToast = true;
      return;
    }

    if (password.length < 8) {
      error = "Password must be at least 8 characters";
      toastMessage = error;
      toastType = "error";
      showToast = true;
      return;
    }

    loading = true;

    try {
      const response = await authAPI.register(name, email, password);
      auth.setUser(response.data.user);
      push("/dashboard");
    } catch (err) {
      error = err.response?.data?.error || "Registration failed";
      toastMessage = error;
      toastType = "error";
      showToast = true;
      loading = false;
    }
  }
</script>

<Toast bind:show={showToast} message={toastMessage} type={toastType} />

<div
  class="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden p-6 py-12 lg:py-24"
>
  <div
    class="absolute inset-0 -z-10 bg-white"
    style="background: radial-gradient(125% 125% at 50% 10%, #fff 40%, #eff6ff 100%);"
  ></div>

  <div class="max-w-md w-full animate-fade-in-up">
    <div class="text-center mb-10">
      <div
        class="mx-auto w-16 h-16 rounded-[1.25rem] bg-blue-600 flex items-center justify-center text-white shadow-2xl shadow-blue-500/30 mb-8 cursor-pointer group active:scale-95 transition-all"
        on:click={() => push("/")}
      >
        <i class="fas fa-layer-group text-2xl"></i>
      </div>
      <h2 class="text-4xl font-black text-slate-900 tracking-tight mb-3">
        Join the workflow
      </h2>
      <p class="text-slate-500 font-medium">
        Start building your products today.
      </p>
    </div>

    <div
      class="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-black/5 border border-slate-100"
    >
      <form on:submit|preventDefault={handleSubmit} class="space-y-5">
        {#if error}
          <div
            class="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest text-center"
          >
            {error}
          </div>
        {/if}

        <div class="space-y-2">
          <label
            for="name"
            class="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            required
            bind:value={name}
            class="block w-full px-6 py-4 bg-slate-50 border-transparent focus:bg-white text-slate-900 font-bold placeholder-slate-300 rounded-2xl transition-all border-2 focus:border-blue-600 outline-none"
          />
        </div>

        <div class="space-y-2">
          <label
            for="email"
            class="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1"
          >
            Work Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@company.com"
            required
            bind:value={email}
            class="block w-full px-6 py-4 bg-slate-50 border-transparent focus:bg-white text-slate-900 font-bold placeholder-slate-300 rounded-2xl transition-all border-2 focus:border-blue-600 outline-none"
          />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="space-y-2">
            <label
              for="password"
              class="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              bind:value={password}
              class="block w-full px-5 py-4 bg-slate-50 border-transparent focus:bg-white text-slate-900 font-bold placeholder-slate-300 rounded-2xl transition-all border-2 focus:border-blue-600 outline-none"
            />
          </div>
          <div class="space-y-2">
            <label
              for="confirm"
              class="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1 text-ellipsis overflow-hidden"
            >
              Confirm
            </label>
            <input
              id="confirm"
              type="password"
              placeholder="••••••••"
              required
              bind:value={confirmPassword}
              class="block w-full px-5 py-4 bg-slate-50 border-transparent focus:bg-white text-slate-900 font-bold placeholder-slate-300 rounded-2xl transition-all border-2 focus:border-blue-600 outline-none"
            />
          </div>
        </div>

        <div class="pt-4">
          <button
            type="submit"
            disabled={loading}
            class="btn btn-primary w-full py-5 text-sm font-black shadow-xl shadow-blue-500/20 active:scale-[0.98] disabled:opacity-70"
          >
            {#if loading}
              <i class="fas fa-spinner fa-spin mr-2"></i> Creating account...
            {:else}
              Get Started Free
            {/if}
          </button>
        </div>
      </form>

      <div class="mt-10 pt-8 border-t border-slate-100 text-center">
        <p class="text-sm text-slate-500 font-medium">
          Already have an account?
          <a
            href="/login"
            use:link
            class="text-blue-600 font-black hover:underline underline-offset-4 ml-1"
          >
            Sign in
          </a>
        </p>
      </div>
    </div>
  </div>
</div>
