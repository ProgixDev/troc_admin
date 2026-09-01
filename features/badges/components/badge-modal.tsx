"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { BADGE_ICONS, EMPTY_BADGE_INPUT, type BadgeInput } from "../model";

export function BadgeModal({
  open,
  onOpenChange,
  initial,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Present when editing an existing badge; absent when creating. */
  initial?: BadgeInput;
  onSubmit: (input: BadgeInput) => void;
}) {
  const [input, setInput] = React.useState<BadgeInput>(EMPTY_BADGE_INPUT);

  React.useEffect(() => {
    if (open) setInput(initial ?? EMPTY_BADGE_INPUT);
  }, [open, initial]);

  const patch = (next: Partial<BadgeInput>) => setInput((prev) => ({ ...prev, ...next }));

  const submit = () => {
    if (!input.name.trim()) return;
    onSubmit({ ...input, name: input.name.trim() });
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={initial ? "Modifier le badge" : "Nouveau badge"}
      description="Les badges ne sont visibles sur un profil que lorsqu'un administrateur les attribue à ce membre."
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button variant="primary" onClick={submit} disabled={!input.name.trim()}>
            {initial ? "Enregistrer" : "Créer le badge"}
          </Button>
        </>
      }
    >
      <Field label="Nom">
        <Input
          autoFocus
          value={input.name}
          onChange={(event) => patch({ name: event.target.value })}
          onKeyDown={(event) => event.key === "Enter" && submit()}
          placeholder="ex. Top Échangeur"
        />
      </Field>

      <Field label="Description" hint="Affichée sur le profil du membre.">
        <Textarea
          rows={2}
          value={input.description}
          onChange={(event) => patch({ description: event.target.value })}
          placeholder="Attribué aux membres ayant complété 5 échanges."
        />
      </Field>

      <Field label="Critère / accomplissement" hint="Visible uniquement côté back-office.">
        <Input
          value={input.criteria}
          onChange={(event) => patch({ criteria: event.target.value })}
          placeholder="5 échanges complétés"
        />
      </Field>

      <Field label="Icône">
        <Select
          value={input.icon}
          onValueChange={(next) => patch({ icon: next })}
          options={BADGE_ICONS.map((icon) => ({ value: icon, label: icon }))}
          ariaLabel="Icône"
        />
      </Field>

      <label className="flex items-center justify-between gap-3">
        <span className="text-[13px] text-muted">
          Actif — un badge inactif ne peut plus être attribué.
        </span>
        <Switch
          checked={input.active}
          onCheckedChange={(checked) => patch({ active: checked })}
          ariaLabel="Actif"
        />
      </label>
    </Modal>
  );
}
