"use client";

import * as React from "react";
import { X } from "lucide-react";

import type { ListingKind } from "@/domain";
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
  onCreate: (input: { label: string; kind: ListingKind; subcategories: string[] }) => void;
}) {
  const [label, setLabel] = React.useState("");
  const [kind, setKind] = React.useState<ListingKind>(defaultKind);
  const [subcategories, setSubcategories] = React.useState<string[]>([]);
  const [subDraft, setSubDraft] = React.useState("");

  React.useEffect(() => {
    if (open) {
      setLabel("");
      setKind(defaultKind);
      setSubcategories([]);
      setSubDraft("");
    }
  }, [open, defaultKind]);

  const addSubcategory = () => {
    const next = subDraft.trim();
    if (!next || subcategories.includes(next)) return;
    setSubcategories((prev) => [...prev, next]);
    setSubDraft("");
  };

  const removeSubcategory = (name: string) => {
    setSubcategories((prev) => prev.filter((entry) => entry !== name));
  };

  const submit = () => {
    if (!label.trim()) return;
    onCreate({ label: label.trim(), kind, subcategories });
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
          placeholder="ex. Réparation"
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

      <Field
        label="Sous-catégories"
        hint="ex. Téléphone, PC, PlayStation, Xbox — modifiables ensuite depuis la fiche catégorie."
      >
        <div className="flex items-center gap-1.5">
          <Input
            value={subDraft}
            onChange={(event) => setSubDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === ",") {
                event.preventDefault();
                addSubcategory();
              }
            }}
            placeholder="ex. Téléphone"
          />
          <Button variant="secondary" onClick={addSubcategory} disabled={!subDraft.trim()}>
            Ajouter
          </Button>
        </div>

        {subcategories.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {subcategories.map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-1 rounded-full bg-sunken py-1 pl-2.5 pr-1.5 text-[12.5px] font-medium text-ink"
              >
                {name}
                <button
                  onClick={() => removeSubcategory(name)}
                  aria-label={`Retirer ${name}`}
                  className="focus-ring grid size-4 place-items-center rounded-full text-faint hover:bg-black/[0.06] hover:text-ink"
                >
                  <X strokeWidth={2} className="size-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </Field>
    </Modal>
  );
}
