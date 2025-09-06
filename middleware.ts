import { withAuth } from "next-auth/middleware"

export default withAuth(
  function middleware(req) {
    // Add any additional middleware logic here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Protect admin routes
        if (req.nextUrl.pathname.startsWith("/admin")) {
          return token?.role === "ADMIN"
        }

        // Allow access to other protected routes if user is authenticated
        return !!token
      },
    },
  },
)

export const config = {
  matcher: ["/admin/:path*", "/profile/:path*", "/orders/:path*"],
}
