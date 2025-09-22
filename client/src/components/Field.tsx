import React, { PropsWithChildren } from "react";

export function Field({ label, children }: PropsWithChildren<{ label: string }>) {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center", margin: "10px 0" }}>
      <div style={{ width: 120, textAlign: "right" }}>{label}:</div>
      <div>{children}</div>
    </div>
  );
}
