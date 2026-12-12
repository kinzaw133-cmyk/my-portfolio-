import { me } from "@/lib/data";
type Repo = { id: number; name: string; html_url: string; language: string | null; pushed_at: string; stargazers_count: number; fork: boolean };
export default async function GithubActivity() {
  let repos: Repo[] = [];
  try {
    const r = await fetch(`https://api.github.com/users/${me.githubUser}/repos?sort=pushed&per_page=8`, { next: { revalidate: 3600 }, headers: { Accept: "application/vnd.github+json" } });
    if (r.ok) repos = (await r.json() as Repo[]).filter(x => !x.fork).slice(0, 6);
  } catch {}
  if (!repos.length) return <p className="text-muted">GitHub data is unavailable right now. <a className="underline" href={me.github}>View my profile</a>.</p>;
  return (<ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{repos.map(r => (
    <li key={r.id}><a href={r.html_url} target="_blank" rel="noreferrer" className="block border border-line bg-card rounded-xl p-4 hover:border-accent transition">
      <p className="font-medium">{r.name}</p>
      <p className="text-xs text-muted mt-2">{r.language ?? "—"} · ★ {r.stargazers_count} · pushed {new Date(r.pushed_at).toLocaleDateString("en-GB")}</p></a></li>))}</ul>);
}
