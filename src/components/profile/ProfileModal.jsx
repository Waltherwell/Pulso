import React from "react";
import { Avatar } from "../Avatar";

export function ProfileModal({ profile, onClose, onSave }) {
  const [form, setForm] = React.useState({
    fullName: profile?.full_name || "",
    email: profile?.email || "",
    phone: profile?.phone || "",
    businessName: profile?.business_name || "",
    avatarFile: null,
  });

  const [previewUrl, setPreviewUrl] = React.useState(profile?.avatar_url || "");
  const [loading, setLoading] = React.useState(false);
  const [localError, setLocalError] = React.useState("");

  React.useEffect(() => {
    setForm({
      fullName: profile?.full_name || "",
      email: profile?.email || "",
      phone: profile?.phone || "",
      businessName: profile?.business_name || "",
      avatarFile: null,
    });

    setPreviewUrl(profile?.avatar_url || "");
  }, [profile]);

  React.useEffect(() => {
    if (!form.avatarFile) {
      setPreviewUrl(profile?.avatar_url || "");
      return;
    }

    const objectUrl = URL.createObjectURL(form.avatarFile);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [form.avatarFile, profile?.avatar_url]);

  async function handleSave() {
    setLocalError("");

    if (!form.fullName.trim()) {
      setLocalError("Informe seu nome.");
      return;
    }

    if (!form.email.trim()) {
      setLocalError("Informe seu e-mail.");
      return;
    }

    setLoading(true);

    try {
      await onSave(form);
      onClose();
    } catch (error) {
      setLocalError(
        error instanceof Error ? error.message : "Erro ao atualizar perfil."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-[2rem] bg-white p-6 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#0F3D3E]/55">
              PULSO
            </p>

            <h2 className="text-xl font-semibold text-[#1E1E1E] mt-1">
              Meu perfil
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-full bg-[#F4EFE8] text-[#1E1E1E] font-bold"
          >
            ×
          </button>
        </div>

        <div className="flex flex-col items-center gap-3 mb-5">
          <Avatar name={form.fullName} avatarUrl={previewUrl} size="lg" />

          <p className="text-xs text-[#1E1E1E]/55 text-center">
            Atualize seus dados, troque sua foto ou mantenha as iniciais do seu nome.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-[#1E1E1E]">
              Seu nome
            </label>

            <input
              value={form.fullName}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  fullName: event.target.value,
                }))
              }
              placeholder="Seu nome"
              className="mt-2 w-full rounded-2xl bg-[#F4EFE8] px-4 py-3 text-sm outline-none border border-transparent focus:border-[#0F3D3E]/20"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-[#1E1E1E]">
              Telefone
            </label>

            <input
              value={form.phone}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  phone: event.target.value,
                }))
              }
              placeholder="(51) 99999-9999"
              className="mt-2 w-full rounded-2xl bg-[#F4EFE8] px-4 py-3 text-sm outline-none border border-transparent focus:border-[#0F3D3E]/20"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-[#1E1E1E]">
              E-mail
            </label>

            <input
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  email: event.target.value,
                }))
              }
              placeholder="seu@email.com"
              className="mt-2 w-full rounded-2xl bg-[#F4EFE8] px-4 py-3 text-sm outline-none border border-transparent focus:border-[#0F3D3E]/20"
            />

            <p className="mt-2 text-xs text-[#1E1E1E]/50">
              Se trocar o e-mail, talvez seja necessário confirmar pelo link enviado.
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-[#1E1E1E]">
              Nome do negócio
            </label>

            <input
              value={form.businessName}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  businessName: event.target.value,
                }))
              }
              placeholder="Ex: Studio Mariana"
              className="mt-2 w-full rounded-2xl bg-[#F4EFE8] px-4 py-3 text-sm outline-none border border-transparent focus:border-[#0F3D3E]/20"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-[#1E1E1E]">
              Foto de perfil
            </label>

            <div className="mt-2 rounded-2xl bg-[#F4EFE8] px-4 py-4 border border-[#0F3D3E]/10">
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(event) => {
                  const file = event.target.files?.[0] || null;

                  setForm((current) => ({
                    ...current,
                    avatarFile: file,
                  }));
                }}
                className="block w-full text-sm text-[#1E1E1E]/70 file:mr-4 file:rounded-xl file:border-0 file:bg-[#F9D00B] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#1E1E1E]"
              />

              {form.avatarFile ? (
                <p className="mt-2 text-xs font-medium text-[#0F3D3E]">
                  Nova foto: {form.avatarFile.name}
                </p>
              ) : (
                <p className="mt-2 text-xs text-[#1E1E1E]/50">
                  PNG, JPG ou WEBP até 2MB.
                </p>
              )}
            </div>
          </div>

          {localError ? (
            <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {localError}
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleSave}
            disabled={loading}
            className="w-full rounded-2xl bg-[#0F3D3E] text-white py-3.5 text-sm font-semibold shadow-md disabled:opacity-60"
          >
            {loading ? "Salvando..." : "Salvar perfil"}
          </button>
        </div>
      </div>
    </div>
  );
}