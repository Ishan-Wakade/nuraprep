import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import {
  resolveLearnerIdentity,
  type LearnerIdentity,
} from "@/lib/auth/authorization";
import { getCurrentSession } from "@/lib/auth/session";
import { getServerEnvironment } from "@/lib/env/server";

export type { LearnerIdentity } from "@/lib/auth/authorization";

const getCachedLearnerIdentity = cache(
  async (): Promise<LearnerIdentity | undefined> => {
    const environment = getServerEnvironment();
    const session = await getCurrentSession();

    return resolveLearnerIdentity(
      session?.user,
      environment.APP_ENV !== "production" && environment.DEV_LEARNER_ENABLED,
    );
  },
);

export async function requireLearner(): Promise<LearnerIdentity> {
  const identity = await getCachedLearnerIdentity();

  if (!identity) redirect("/sign-in?returnTo=/practice");
  return identity;
}
