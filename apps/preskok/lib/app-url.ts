// On Vercel, use the deployment's own host so OG images and canonical URLs
// never point at a local value of NEXT_PUBLIC_APP_URL.
function vercelHost() {
  if (process.env.VERCEL_ENV === "production") {
    return process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
  }

  return process.env.VERCEL_URL
}

const host = vercelHost()

export const appUrl = host
  ? `https://${host}`
  : process.env.NEXT_PUBLIC_APP_URL!

export function absoluteUrl(path: string) {
  return `${appUrl}${path}`
}
