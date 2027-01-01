import { notFound } from "next/navigation"

/** Unknown public routes keep the navbar and footer around the 404. */
export default function UnknownRoute() {
    notFound()
}
