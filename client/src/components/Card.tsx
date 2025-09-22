import React, { PropsWithChildren } from "react";

export default function Card({ children }: PropsWithChildren) {
  return (
    <div style={{
      background: "#eee",
      padding: 24,
      borderRadius: 8,
      maxWidth: 680,
      margin: "0 auto"
    }}>
      {children}
    </div>
  );
}
