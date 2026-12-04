import { redirect } from "next/navigation";
import { getEnter } from "../actions/auth";

export const dynamic = "force-dynamic";

export default async function Home() {
    const session = await getEnter();
    if (session) {
        redirect("/dashboard");
    } else {
        redirect("/auth")
    }
}