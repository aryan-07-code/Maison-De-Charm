"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { BespokeBagBuilder } from "@/components/BespokeBagBuilder";

export function AtelierClient() {
  const searchParams = useSearchParams();
  const vesselParam = searchParams.get("vessel") ?? undefined;
  const charmsParam = searchParams.get("charms");
  const initialCharmIds = charmsParam
    ? charmsParam.split(",").filter(Boolean)
    : undefined;

  return (
    <BespokeBagBuilder
      initialVesselId={vesselParam}
      initialCharmIds={initialCharmIds}
    />
  );
}
