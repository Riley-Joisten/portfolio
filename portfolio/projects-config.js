const portfolioProtocol = typeof window !== "undefined" ? window.location.protocol : "https:";
const portfolioHost = typeof window !== "undefined" ? window.location.hostname : "";

function isIpv4Host(host) {
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
}

const portfolioBaseDomain =
  !portfolioHost || portfolioHost === "localhost" || isIpv4Host(portfolioHost)
    ? ""
    : portfolioHost
        .replace(/^portfolio\./, "")
        .replace(/^www\./, "");

function buildPublicUrl(subdomain) {
  if (!portfolioBaseDomain) {
    return "";
  }

  return `${portfolioProtocol}//${subdomain}.${portfolioBaseDomain}`;
}

window.PORTFOLIO_PROJECT_LINKS = {
  sushi: {
    liveUrl: buildPublicUrl("sushi"),
    localPort: 3003,
    status: "Local build ready",
    hosting: "Frontend + API host",
    note: "Deploy the frontend and backend together, then paste the public URL here for the portfolio launcher.",
  },
  dcsa: {
    liveUrl: buildPublicUrl("dcsa"),
    localPort: 3001,
    status: "Ready for Vercel",
    hosting: "Vercel",
    note: "Add the public Supabase variables before publishing this build.",
  },
  inft: {
    liveUrl: buildPublicUrl("inft"),
    localPort: 3002,
    status: "Ready for Vercel with MongoDB Atlas",
    hosting: "Vercel",
    note: "Set MONGODB_URI for the deployed app so the frontend and API can share one public domain.",
  },
  assignment3: {
    liveUrl: buildPublicUrl("assignment3"),
    localPort: 3004,
    status: "Needs a container host",
    hosting: "Container host",
    note: "This stack needs PHP, Node, and Postgres running together on a container-friendly host.",
  },
  textual: {
    liveUrl: buildPublicUrl("textual"),
    localPort: 3005,
    status: "Needs a Python host",
    hosting: "Python app host",
    note: "Run the app with textual serve on a Python host, then paste the public URL here.",
  },
};
