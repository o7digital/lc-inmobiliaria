"use client";
import { ReactNode } from "react";
import { Provider } from "react-redux";
import store from "@/redux/store";
import { SiteContent } from "./SiteContent";
export default function Providers({
  children,
  content,
}: {
  children: ReactNode;
  content: Record<string, string>;
}) {
  return (
    <Provider store={store}>
      <SiteContent initialValues={content}>{children}</SiteContent>
    </Provider>
  );
}
