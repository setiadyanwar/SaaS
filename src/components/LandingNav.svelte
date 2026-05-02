<script>
  import { link, push } from "svelte-spa-router";
  import { onMount } from "svelte";

  let scrolled = false;
  let hidden = false;
  let lastScrollY = 0;

  onMount(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrolled = currentScrollY > 20;

      // Smart hide logic
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        hidden = true;
      } else {
        hidden = false;
      }

      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });
</script>

<nav
  class="fixed top-0 left-0 right-0 z-[100] transition-all duration-500 {scrolled
    ? 'py-4'
    : 'py-8'} {hidden
    ? '-translate-y-full opacity-0'
    : 'translate-y-0 opacity-100'}"
>
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div
      class="glass rounded-[2rem] px-6 lg:px-8 py-4 flex items-center justify-between shadow-2xl shadow-black/5 transition-all duration-500 {scrolled
        ? 'shadow-blue-500/10'
        : ''}"
    >
      <div class="flex items-center gap-12">
        <div
          class="flex items-center gap-3 cursor-pointer group"
          on:click={() => push("/")}
        >
          <div
            class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-all duration-500"
          >
            <i class="fas fa-layer-group"></i>
          </div>
          <span
            class="text-2xl font-black tracking-tighter uppercase text-slate-900"
            >TaskFlow</span
          >
        </div>

        <div
          class="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-500"
        >
          <a href="#features" class="hover:text-blue-600 transition-colors"
            >Features</a
          >
          <a href="#method" class="hover:text-blue-600 transition-colors"
            >Methodology</a
          >
          <a href="#pricing" class="hover:text-blue-600 transition-colors"
            >Pricing</a
          >
        </div>
      </div>

      <div class="flex items-center gap-4 lg:gap-8">
        <a
          href="/login"
          use:link
          class="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
        >
          Sign In
        </a>
        <a
          href="/register"
          use:link
          class="btn bg-slate-900 text-white text-xs lg:text-sm px-6 py-2.5 hover:bg-slate-800 shadow-xl shadow-black/10"
        >
          Get Started
        </a>
      </div>
    </div>
  </div>
</nav>
