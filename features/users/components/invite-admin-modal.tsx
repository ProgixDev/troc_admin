"use client";

import * as React from "react";

import { ADMIN_ROLE_LABELS, type AdminRole } from "@/features/auth";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { useToast } from "@/components/ui/toast";

const ROLE_OPTIONS = (Object.keys(ADMIN_ROLE_LABELS) as AdminRole[]).map((value) => ({
  value,
  label: ADMIN_ROLE_LABELS[value],
}));

export function InviteAdminModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [role, setRole] = React.useState<AdminRole>("moderator");
  const [sending, setSending] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setEmail("");
      setName("");
      setRole("moderator");
    }
  }, [open]);

  const submit = async () => {
    if (!email.trim() || sending) return;
    setSending(true);
    try {
      const response = await fetch("/api/admin/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), name: name.trim(), role }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? "invite_failed");

      toast({
        title: "Invitation envoyée",
        description: email.trim(),
        tone: "success",
      });
      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Invitation impossible",
        description: error instanceof Error ? error.message : email.trim(),
        tone: "warning",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Inviter un admin"
      description="Un e-mail avec un lien d'activation est envoyé immédiatement."
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button variant="primary" onClick={submit} disabled={!email.trim() || sending}>
            {sending ? "Envoi…" : "Envoyer l'invitation"}
          </Button>
        </>
      }
    >
      <Field label="E-mail">
        <Input
          type="email"
          autoFocus
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && submit()}
          placeholder="collegue@troctravail.fr"
        />
      </Field>

      <Field label="Nom" hint="Optionnel — affiché dans la topbar une fois le compte activé.">
        <Input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="ex. Sarah Benali"
        />
      </Field>

      <Field label="Rôle">
        <Select
          value={role}
          onValueChange={(next) => setRole(next as AdminRole)}
          options={ROLE_OPTIONS}
          ariaLabel="Rôle"
        />
      </Field>
    </Modal>
  );
}
