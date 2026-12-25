import { AuthConfig } from "convex/server";

export default {
    providers: [
        {
            // See https://docs.convex.dev/auth/clerk#configuring-dev-and-prod-instances
            domain: "https://choice-man-1600.clerk.accounts.dev",
            applicationID: "convex",
        },
    ],
} satisfies AuthConfig;
