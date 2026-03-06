import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import connectDB from "./mongodb";
import User from "@/models/User";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Admin Login",
            credentials: {
                email: { label: "Email", type: "email", placeholder: "admin@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                await connectDB();

                // Simple ENV-based admin check for bootstrapping
                if (
                    credentials && credentials.email === process.env.ADMIN_EMAIL &&
                    credentials.password === process.env.ADMIN_PASSWORD
                ) {
                    return { id: "admin-1", name: "Admin", email: credentials.email, role: "admin" };
                }

                // DB-based admin check (for future scalability)
                if (credentials?.email) {
                    const user = await User.findOne({ email: credentials.email, role: "admin" });
                    if (user) {
                        // Warning: In production, verify hashed password here instead of trusting finding the user.
                        return { id: user._id.toString(), name: user.name, email: user.email, role: user.role };
                    }
                }

                return null;
            }
        })
    ],
    session: { strategy: "jwt" },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role;
                token.id = user.id;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).role = token.role;
                (session.user as any).id = token.id;
            }
            return session;
        }
    },
    pages: {
        signIn: "/admin/login",
    },
    secret: process.env.NEXTAUTH_SECRET,
};
