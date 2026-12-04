import { NotFoundMessage } from "@/components/NotFoundMessage";

/** `notFound()` from a site page renders inside the site layout, which already has `<main id="main">`. */
export default function SiteNotFound() {
  return <NotFoundMessage />;
}
