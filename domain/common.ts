/** Shared value unions used across more than one feature. */
export type UserStatus = "active" | "pending" | "suspended";
export type UserPlan = "freemium" | "premium";
export type ListingStatus = "active" | "pending" | "suspended" | "traded" | "rejected";
export type ListingKind = "service" | "object";
export type DisputeStatus = "open" | "reviewing" | "resolved" | "dismissed";
export type DisputeSeverity = "low" | "medium" | "high";
export type SubmissionStatus = "pending" | "approved" | "rejected";
