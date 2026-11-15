"use client";
import { createClient } from "../../lib/supabase";
export default function SignOutButton(){async function signOut(){await createClient().auth.signOut();window.location.assign("/");}return <button onClick={signOut} className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10">Sign out</button>}
