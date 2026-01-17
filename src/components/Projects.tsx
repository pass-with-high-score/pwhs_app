import { getTopRepos } from "@/lib/github";
import ProjectsClient from "./ProjectsClient";

export default async function Projects() {
    const repos = await getTopRepos(5);

    return <ProjectsClient repos={repos} />;
}
