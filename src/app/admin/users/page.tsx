"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Pencil, Trash2, Users, X, AlertCircle, Check } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { User } from "@/types";

const DEPARTMENTS = [
  "devsion", "riset", "medinfo", "psdm", "kewirausahaan", "kesekretariatan", "pengabdian",
];

interface FormData {
  name: string;
  email: string;
  password: string;
  role: "admin" | "department";
  department: string;
}

const EMPTY_FORM: FormData = {
  name: "",
  email: "",
  password: "",
  role: "department",
  department: "",
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/users");
    if (res.ok) {
      const data = await res.json();
      setUsers(data.users ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  function openNew() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setError("");
    setShowForm(true);
  }

  function openEdit(user: User) {
    setForm({
      name: user.name,
      email: user.email,
      password: "", // password left blank = don't change
      role: user.role,
      department: user.department ?? "",
    });
    setEditingId(user.id);
    setError("");
    setShowForm(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const body: Record<string, string> = {
      name: form.name,
      email: form.email,
      role: form.role,
      department: form.department,
    };
    // Include password only if provided
    if (form.password) body.password = form.password;

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `/api/users/${editingId}` : "/api/users";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.message ?? "Terjadi kesalahan.");
    } else {
      setSuccessMsg(editingId ? "Akun berhasil diperbarui." : "Akun berhasil dibuat.");
      setTimeout(() => setSuccessMsg(""), 3000);
      setShowForm(false);
      setEditingId(null);
      fetchUsers();
    }
    setSaving(false);
  }

  async function handleDelete() {
    if (!deleteId) return;
    setDeleting(true);
    const res = await fetch(`/api/users/${deleteId}`, { method: "DELETE" });
    if (res.ok) {
      setSuccessMsg("Akun berhasil dihapus.");
      setTimeout(() => setSuccessMsg(""), 3000);
      fetchUsers();
    } else {
      const data = await res.json();
      setError(data.message ?? "Gagal menghapus akun.");
    }
    setDeleteId(null);
    setDeleting(false);
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading font-bold text-2xl text-white">Kelola Users</h1>
          <p className="text-[#6B7280] text-sm mt-1">Manajemen akun pengurus departemen</p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white text-sm font-medium hover:shadow-[0_0_16px_rgba(114,160,193,0.3)] transition-all"
        >
          <Plus size={15} />
          Tambah Akun
        </button>
      </div>

      {/* Success / Error */}
      {successMsg && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-6">
          <Check size={16} />
          {successMsg}
        </div>
      )}
      {error && !showForm && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-6">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {/* Users table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-6 h-6 border-2 border-[#72A0C1]/20 border-t-[#72A0C1] rounded-full animate-spin" />
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-16">
            <Users size={40} className="text-[#2d3748] mx-auto mb-3" />
            <p className="text-[#4B5563] text-sm">Belum ada akun terdaftar.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(114,160,193,0.1)]">
                  <th className="text-left px-6 py-4 text-[10px] font-bold text-[#4B5563] uppercase tracking-widest">Nama</th>
                  <th className="text-left px-4 py-4 text-[10px] font-bold text-[#4B5563] uppercase tracking-widest hidden sm:table-cell">Email</th>
                  <th className="text-left px-4 py-4 text-[10px] font-bold text-[#4B5563] uppercase tracking-widest">Role</th>
                  <th className="text-left px-4 py-4 text-[10px] font-bold text-[#4B5563] uppercase tracking-widest hidden md:table-cell">Departemen</th>
                  <th className="text-left px-4 py-4 text-[10px] font-bold text-[#4B5563] uppercase tracking-widest hidden lg:table-cell">Dibuat</th>
                  <th className="px-4 py-4" />
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr
                    key={u.id}
                    className="border-b border-[rgba(114,160,193,0.06)] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-white text-sm font-medium">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden sm:table-cell">
                      <span className="text-[#6B7280] text-sm">{u.email}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                          u.role === "admin"
                            ? "bg-[rgba(114,160,193,0.15)] text-[#72A0C1]"
                            : "bg-white/5 text-[#6B7280]"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <span className="text-[#6B7280] text-sm capitalize">{u.department ?? "—"}</span>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <span className="text-[#4B5563] text-xs">{formatDate(u.created_at)}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1 justify-end">
                        <button
                          onClick={() => openEdit(u)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-[#72A0C1] hover:bg-[rgba(114,160,193,0.1)] transition-all"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => setDeleteId(u.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-red-400 hover:bg-red-500/10 transition-all"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create/Edit form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md glass-card rounded-2xl border border-[rgba(114,160,193,0.15)] p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-white text-lg">
                {editingId ? "Edit Akun" : "Tambah Akun Baru"}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-white hover:bg-white/10 transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {error && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs mb-5">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">Nama *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Nama lengkap..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm placeholder:text-[#4B5563] outline-none focus:border-[rgba(114,160,193,0.4)] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">
                  Email *{editingId && " (tidak bisa diubah)"}
                </label>
                <input
                  type="email"
                  required={!editingId}
                  disabled={!!editingId}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@domain.ac.id"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm placeholder:text-[#4B5563] outline-none focus:border-[rgba(114,160,193,0.4)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">
                  Password {editingId ? "(kosongkan jika tidak ingin mengubah)" : "*"}
                </label>
                <input
                  type="password"
                  required={!editingId}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder={editingId ? "Kosongkan jika tidak berubah" : "Min. 8 karakter"}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm placeholder:text-[#4B5563] outline-none focus:border-[rgba(114,160,193,0.4)] transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">Role *</label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value as "admin" | "department" })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm outline-none focus:border-[rgba(114,160,193,0.4)]"
                  >
                    <option value="department">Department</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">
                    Departemen{form.role === "department" ? " *" : ""}
                  </label>
                  <select
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    required={form.role === "department"}
                    disabled={form.role === "admin"}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm outline-none focus:border-[rgba(114,160,193,0.4)] disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <option value="">Pilih...</option>
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d} className="capitalize">{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-3 rounded-xl border border-[rgba(114,160,193,0.2)] text-[#6B7280] text-sm font-medium hover:text-white hover:border-[rgba(114,160,193,0.4)] transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white text-sm font-bold disabled:opacity-50 hover:shadow-[0_0_16px_rgba(114,160,193,0.3)] transition-all"
                >
                  {saving ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Menyimpan...
                    </span>
                  ) : editingId ? "Simpan Perubahan" : "Buat Akun"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-sm glass-card rounded-2xl border border-[rgba(114,160,193,0.15)] p-6">
            <h2 className="font-heading font-bold text-white text-lg mb-2">Hapus Akun?</h2>
            <p className="text-[#6B7280] text-sm mb-6">
              Akun ini akan dihapus permanen beserta semua post yang dimilikinya.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 rounded-xl border border-[rgba(114,160,193,0.2)] text-[#6B7280] text-sm hover:text-white transition-all"
              >
                Batal
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 py-2.5 rounded-xl bg-red-500/90 text-white text-sm font-medium disabled:opacity-50 hover:bg-red-500 transition-all"
              >
                {deleting ? "Menghapus..." : "Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
