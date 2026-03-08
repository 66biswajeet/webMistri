import React from "react";
import EditorClient from "./EditorClient";

type Props = { params: { id: string } };

export default function Page({ params }: Props) {
  return <EditorClient id={params.id} />;
}
