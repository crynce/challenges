import React from 'react';

/**
 * Fix: Added React import to provide access to the React namespace for React.ReactNode.
 * This is required in .ts files when referencing React types.
 */
export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon?: React.ReactNode;
}