import { permanentRedirect } from "next/navigation";

export default function CustomersRedirectPage() {
  permanentRedirect("/features/unit-inventory");
}
