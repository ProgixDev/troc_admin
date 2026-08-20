"use client";

import * as React from "react";

import type { ListingKind } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";

export function AddCategoryModal({
  open,
  onOpenChange,
  defaultKind,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultKind: ListingKind;
  onCreate: (input: { label: string; kind: ListingKind; options: number }) => void;
}) {
  const [label, setLabel] = React.useState("");
  const [kind, setKind] = React.useState<ListingKind>(defaultKind);
  const [options, setOptions] = React.useState("4");

  React.useEffect(() => {
    if (open) {
      setLabel("");
      setKind(defaultKind);
      setOptions("4");
    }
  }, [open, defaultKind]);

  const submit = () => {
    if (!label.trim()) return;
    onCreate({ label: label.trim(), kind, options: Math.max(0, Number(options) || 0) });
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Nouvelle catégorie"
      description="Elle apparaîtra immédiatement dans l'onboarding, le formulaire de publication et la recherche."
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button variant="primary" onClick={submit} disabled={!label.trim()}>
            Créer la catégorie
          </Button>
        </>
      }
    >
      <Field label="Intitulé">
        <Input
          autoFocus
          value={label}
          onChange={(event) => setLabel(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && submit()}
          placeholder="ex. Rénovation énergétique"
        />
      </Field>

      <Field label="Référentiel">
        <Select
          value={kind}
          onValueChange={(next) => setKind(next as ListingKind)}
          options={[
            { value: "service", label: "Services / prestations" },
            { value: "object", label: "Objets" },
          ]}
          ariaLabel="Référentiel"
        />
      </Field>

      <Field label="Sous-catégories" hint="Nombre d'options proposées à la publication.">
        <Input
          type="number"
          min={0}
          inputMode="numeric"
          value={options}
          onChange={(event) => setOptions(event.target.value)}
          className="num"
        />
      </Field>
    </Modal>
  );
}
