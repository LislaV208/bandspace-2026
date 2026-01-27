"use client";

import { AppFormButton } from "@/components/AppFormButton";
import { FormInput } from "@/components/FormInput";
import { bandsApi } from "@/features/bands/bands.api";
import { useUserProfileStore } from "@/features/user-profile/stores/user-profile.store";
import { getErrorMessage } from "@/lib/errors";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export const CreateBandForm: React.FC = () => {
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loadProfile = useUserProfileStore((s) => s.loadProfile);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      await bandsApi.createBand(name);
      await loadProfile(); // Fetch user with the new membership
      router.push("/");
    } catch (err: unknown) {
      setError(getErrorMessage(err) || "Wystąpił błąd podczas tworzenia zespołu.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto bg-slate-900 p-8 rounded-2xl border border-slate-800">
      <h2 className="text-2xl font-bold text-white mb-6">Dodaj zespół</h2>
      <p className="text-slate-400 mb-8">
        Aby kontynuować potrzebujemy informacji o Twoim zespole.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <FormInput
          id="bandName"
          label="Nazwa zespołu"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Wpisz nazwę..."
          disabled={isLoading}
          required
          error={error || undefined}
        />

        <AppFormButton
          isLoading={isLoading}
          disabled={!name.trim()}
        >
          Kontynuuj
        </AppFormButton>
      </form>
    </div>
  );
};
