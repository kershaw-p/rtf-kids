'use client';

import React from 'react';

export default function PrintSheetButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-secondary no-print"
    >
      🖨️ Print A4 Family &amp; Sunday-School Sheet
    </button>
  );
}
