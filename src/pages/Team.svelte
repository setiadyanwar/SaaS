<script>
    import { onMount } from "svelte";
    import { push } from "svelte-spa-router";
    import { auth } from "../stores/auth";
    import { workspacesAPI, usersAPI } from "../lib/api";
    import DashboardLayout from "../components/DashboardLayout.svelte";

    let members = [];
    let loading = true;
    let showInviteModal = false;
    let inviteEmail = "";
    let inviteRole = "member";

    onMount(async () => {
        if (!$auth.isAuthenticated && !$auth.loading) {
            push("/login");
            return;
        }
        await loadTeam();
    });

    async function loadTeam() {
        try {
            loading = true;
            // In a real app, we'd fetch from a specific workspace
            // members = await workspacesAPI.getMembers(currentWorkspaceId);

            // Refined mock data
            members = [
                {
                    id: 1,
                    name: "John Floo",
                    email: "john@floo.app",
                    role: "Owner",
                    status: "Active",
                    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
                    joined: "Jan 12, 2024",
                },
                {
                    id: 2,
                    name: "Alice Smith",
                    email: "alice@floo.app",
                    role: "Admin",
                    status: "Active",
                    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop",
                    joined: "Jan 15, 2024",
                },
                {
                    id: 3,
                    name: "Mark Wilson",
                    email: "mark@floo.app",
                    role: "Member",
                    status: "Pending",
                    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
                    joined: "Feb 01, 2024",
                },
                {
                    id: 4,
                    name: "Sarah Connor",
                    email: "sarah@floo.app",
                    role: "Guest",
                    status: "Active",
                    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
                    joined: "Feb 05, 2024",
                },
            ];
        } catch (err) {
            console.error(err);
        } finally {
            loading = false;
        }
    }

    function getRoleBadgeStyle(role) {
        switch (role.toLowerCase()) {
            case "owner":
                return "bg-blue-50 text-blue-700 border-blue-100 ring-1 ring-blue-700/10";
            case "admin":
                return "bg-indigo-50 text-indigo-700 border-indigo-100 ring-1 ring-indigo-700/10";
            case "member":
                return "bg-slate-50 text-slate-700 border-slate-200 ring-1 ring-slate-700/5";
            default:
                return "bg-slate-50 text-slate-500 border-slate-100 ring-1 ring-slate-500/5";
        }
    }

    function getStatusDot(status) {
        return status === "Active" ? "bg-emerald-500" : "bg-amber-400";
    }

    async function handleInvite() {
        showInviteModal = false;
        inviteEmail = "";
    }
</script>

<DashboardLayout>
    <div
        class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 animate-fade-in"
    >
        <div>
            <h1 class="text-3xl font-bold text-slate-900 tracking-tight mb-1.5">
                Team Management
            </h1>
            <p class="text-slate-500 text-sm font-medium opacity-80">
                Control workspace access, roles, and member permissions.
            </p>
        </div>
        <div class="flex gap-4">
            <button
                on:click={() => (showInviteModal = true)}
                class="px-5 py-2.5 bg-blue-600 rounded-xl text-xs font-semibold text-white shadow-sm hover:bg-blue-700 hover:shadow-md transition-all flex items-center gap-2"
            >
                <i class="fas fa-plus text-[10px]"></i>
                Invite Member
            </button>
        </div>
    </div>

    <!-- Refined Professional Table -->
    <div
        class="bg-white rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm"
    >
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead class="bg-slate-50/50">
                    <tr>
                        <th
                            class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/60"
                            >Member</th
                        >
                        <th
                            class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/60"
                            >Role</th
                        >
                        <th
                            class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/60"
                            >Status</th
                        >
                        <th
                            class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/60"
                            >Joined</th
                        >
                        <th
                            class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200/60 text-right"
                            >Action</th
                        >
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                    {#each members as member}
                        <tr
                            class="group hover:bg-slate-50/30 transition-colors"
                        >
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-3.5">
                                    <div class="relative">
                                        <img
                                            src={member.avatar}
                                            class="w-10 h-10 rounded-xl object-cover ring-2 ring-white shadow-sm"
                                            alt={member.name}
                                        />
                                        <div
                                            class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white {getStatusDot(
                                                member.status,
                                            )}"
                                        ></div>
                                    </div>
                                    <div>
                                        <p
                                            class="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors"
                                        >
                                            {member.name}
                                        </p>
                                        <p
                                            class="text-xs text-slate-400 font-medium"
                                        >
                                            {member.email}
                                        </p>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <span
                                    class="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight {getRoleBadgeStyle(
                                        member.role,
                                    )}"
                                >
                                    {member.role}
                                </span>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-2">
                                    <span
                                        class="text-xs font-medium {member.status ===
                                        'Active'
                                            ? 'text-slate-700'
                                            : 'text-amber-600'}"
                                    >
                                        {member.status}
                                    </span>
                                </div>
                            </td>
                            <td
                                class="px-6 py-4 text-xs text-slate-500 font-medium"
                            >
                                {member.joined}
                            </td>
                            <td class="px-6 py-4 text-right">
                                <div
                                    class="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <button
                                        class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                                    >
                                        <i class="fas fa-edit text-xs"></i>
                                    </button>
                                    <button
                                        class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
                                    >
                                        <i class="fas fa-trash-alt text-xs"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    {/each}
                </tbody>
            </table>
        </div>
    </div>

    <!-- Role Description Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <div
            class="p-6 bg-white rounded-2xl border border-slate-200/60 shadow-sm transition-all hover:shadow-md group"
        >
            <div
                class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all"
            >
                <i class="fas fa-shield-alt text-lg"></i>
            </div>
            <h4 class="text-sm font-bold text-slate-900 mb-2">
                Workspace Admins
            </h4>
            <p class="text-xs text-slate-500 font-medium leading-relaxed">
                Full access to workspace settings, billing, and member
                management. Can't delete the workspace owner.
            </p>
        </div>
        <div
            class="p-6 bg-white rounded-2xl border border-slate-200/60 shadow-sm transition-all hover:shadow-md group"
        >
            <div
                class="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all"
            >
                <i class="fas fa-users text-lg"></i>
            </div>
            <h4 class="text-sm font-bold text-slate-900 mb-2">Team Members</h4>
            <p class="text-xs text-slate-500 font-medium leading-relaxed">
                Regular access to projects and tasks. Perfect for team
                collaborators who don't need system control.
            </p>
        </div>
        <div
            class="p-6 bg-white rounded-2xl border border-slate-200/60 shadow-sm transition-all hover:shadow-md group"
        >
            <div
                class="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all"
            >
                <i class="fas fa-eye text-lg"></i>
            </div>
            <h4 class="text-sm font-bold text-slate-900 mb-2">
                Guests & Clients
            </h4>
            <p class="text-xs text-slate-500 font-medium leading-relaxed">
                Limited access only to specific assigned projects. Ideal for
                external contractors and clients.
            </p>
        </div>
    </div>

    <!-- Invite Modal - Refined -->
    {#if showInviteModal}
        <div class="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <div
                class="absolute inset-0"
                style="background: rgba(15,23,42,0.3); backdrop-filter: blur(2px);"
                on:click={() => (showInviteModal = false)}
            ></div>
            <div
                class="relative w-full max-w-lg bg-white rounded-2xl p-8 shadow-2xl border border-slate-200 animate-fade-in-up"
            >
                <div class="flex justify-between items-start mb-6">
                    <div>
                        <h3 class="text-xl font-bold text-slate-900">
                            Invite new member
                        </h3>
                        <p class="text-sm text-slate-500 font-medium mt-1">
                            Send an invitation to join your workspace.
                        </p>
                    </div>
                    <button
                        on:click={() => (showInviteModal = false)}
                        class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all"
                    >
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="space-y-5">
                    <div class="space-y-1.5">
                        <label
                            for="email"
                            class="text-xs font-semibold text-slate-700 ml-0.5"
                            >Email Address</label
                        >
                        <input
                            id="email"
                            type="email"
                            bind:value={inviteEmail}
                            placeholder="colleague@company.com"
                            class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none font-medium transition-all"
                        />
                    </div>
                    <div class="space-y-1.5">
                        <label
                            for="role"
                            class="text-xs font-semibold text-slate-700 ml-0.5"
                            >Assigned Role</label
                        >
                        <select
                            id="role"
                            bind:value={inviteRole}
                            class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-600 outline-none font-medium appearance-none"
                        >
                            <option value="member">Member</option>
                            <option value="admin">Admin</option>
                            <option value="guest">Guest</option>
                        </select>
                    </div>
                    <div class="flex gap-3 pt-4">
                        <button
                            on:click={() => (showInviteModal = false)}
                            class="flex-1 py-2.5 rounded-xl font-semibold text-xs text-slate-600 hover:bg-slate-50 transition-all"
                            >Cancel</button
                        >
                        <button
                            on:click={handleInvite}
                            class="flex-[2] py-2.5 bg-blue-600 text-white rounded-xl font-semibold text-xs transition-all hover:bg-blue-700 shadow-sm"
                            >Send invitation</button
                        >
                    </div>
                </div>
            </div>
        </div>
    {/if}
</DashboardLayout>
