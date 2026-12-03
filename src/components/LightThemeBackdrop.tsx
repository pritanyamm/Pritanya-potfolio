/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export function LightThemeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none opacity-100 dark:opacity-0 transition-opacity duration-500 overflow-hidden z-0"
    >
      <div
        className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(163, 217, 119, 0.38) 0%, rgba(25, 135, 84, 0.08) 55%, transparent 75%)",
        }}
      />
      <div
        className="absolute top-[42%] -left-44 w-[480px] h-[480px] rounded-full blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(25, 135, 84, 0.20) 0%, rgba(18, 61, 42, 0.06) 55%, transparent 75%)",
        }}
      />
      <div
        className="absolute -bottom-36 right-[15%] w-[420px] h-[420px] rounded-full blur-3xl opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(163, 217, 119, 0.30) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
