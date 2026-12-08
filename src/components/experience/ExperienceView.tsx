"use client";
import { useMemo, useState } from "react";
import Timeline from "./Timeline";
import FilterPills from "../ui/FilterPills";
import { RolePills } from "../layout/RoleSwitcher";
import { useRole } from "../layout/RoleProvider";
import { jobs, jobTypeLabel, type JobType } from "@/data/experience";
import { pages } from "@/data/pages";

const c = pages.experience;
const types: (JobType | "all")[] = ["all", "job", "internship", "freelance", "open-source"];

/** Filters (type + global role) over the 3D timeline. */
export default function ExperienceView() {
  const { role } = useRole();
  const [type, setType] = useState<JobType | "all">("all");
  const sorted = useMemo(() => [...jobs].sort((a, b) => b.start.localeCompare(a.start)), []);
  const list = sorted.filter((j) => (type === "all" || j.type === type) && (role === "all" || j.roles.includes(role)));
  return (
    <div>
      <div className="surface flex flex-col gap-3 p-3 lg:flex-row lg:items-center lg:justify-between">
        <FilterPills
          label={c.filterLabel}
          layoutId="exp-type"
          value={type}
          onChange={setType}
          options={types.map((t) => ({ id: t, label: t === "all" ? c.all : jobTypeLabel[t], count: t === "all" ? sorted.length : sorted.filter((j) => j.type === t).length }))}
        />
        <RolePills layoutId="exp-role" />
      </div>
      <div className="mt-10">
        <Timeline jobs={list} label={c.header.title} />
        {list.length === 0 && <p className="surface p-8 text-center text-muted">{c.empty}</p>}
      </div>
    </div>
  );
}
