export interface ResultLike {
  nextSteps?: unknown;
  resources?: unknown;
}

export function hasSteps(result?: ResultLike): boolean {
  return Array.isArray(result?.nextSteps) && result!.nextSteps.length > 0;
}

export function hasResources(result?: ResultLike): boolean {
  return Array.isArray(result?.resources) && result!.resources.length > 0;
}
