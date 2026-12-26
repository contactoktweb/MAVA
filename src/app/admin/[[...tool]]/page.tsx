import { Suspense } from "react";
import { Studio } from "./Studio";

/** Panel de administración (Sanity Studio). Se entra con la cuenta de Sanity invitada al proyecto. */
export default function AdminPage() {
  return (
    <Suspense>
      <Studio />
    </Suspense>
  );
}
