<script>
  import Router from "svelte-spa-router";
  import { onMount } from "svelte";
  import { auth } from "./stores/auth";
  import { authAPI } from "./lib/api";
  import "./app.css";

  // Pages
  import Landing from "./pages/Landing.svelte";
  import Login from "./pages/Login.svelte";
  import Register from "./pages/Register.svelte";
  import Dashboard from "./pages/Dashboard.svelte";
  import Projects from "./pages/Projects.svelte";
  import Tasks from "./pages/Tasks.svelte";
  import Kanban from "./pages/Kanban.svelte";
  import Timeline from "./pages/Timeline.svelte";
  import Team from "./pages/Team.svelte";
  import Settings from "./pages/Settings.svelte";
  import NotFound from "./pages/NotFound.svelte";

  // Routes configuration
  const routes = {
    "/": Landing,
    "/login": Login,
    "/register": Register,
    "/dashboard": Dashboard,
    "/kanban": Kanban,
    "/timeline": Timeline,
    "/projects": Projects,
    "/tasks": Tasks,
    "/settings": Settings,
    "*": NotFound,
  };

  onMount(async () => {
    try {
      const response = await authAPI.getMe();
      auth.setUser(response.data.user);
    } catch (error) {
      auth.setLoading(false);
    }
  });
</script>

<Router {routes} />
