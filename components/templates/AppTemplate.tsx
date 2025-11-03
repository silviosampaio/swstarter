"use client";

import Header from "@/components/organisms/Header";
import type { AppTemplateProps } from "@/types/components";

export default function AppTemplate({ children }: AppTemplateProps) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
