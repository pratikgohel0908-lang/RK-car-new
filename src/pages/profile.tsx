import Head from "next/head";
import { GetServerSideProps } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "./api/auth/[...nextauth]";
import { getDb } from "@/lib/mongodb";

type ProfileProps = {
  user: {
    name: string;
    email: string;
    phone?: string;
    city?: string;
    memberSince?: string;
  };
};

export default function ProfilePage({ user }: ProfileProps) {
  return (
    <>
      <Head>
        <title>My Profile | Premium Car Rentals</title>
      </Head>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">
            My Profile
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto">
            Manage your personal details and view your account information.
          </p>
        </div>
      </section>

      {/* Profile Card */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white shadow-lg rounded-2xl p-6">
          {/* Profile Header */}
          <div className="flex flex-col items-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="profile"
              className="w-24 h-24 rounded-full border-4 border-blue-500 shadow-md"
            />
            <h2 className="text-2xl font-bold mt-4 text-gray-800">
              {user.name || "User"}
            </h2>
            <p className="text-gray-500 text-sm">
              {user.city || "Ahmedabad, India"}
            </p>
          </div>

          {/* Details */}
          <div className="mt-8 space-y-4">
            <div className="flex justify-between bg-gray-50 p-4 rounded-lg">
              <span className="font-medium text-gray-700">Full Name</span>
              <span className="text-gray-600">{user.name}</span>
            </div>

            <div className="flex justify-between bg-gray-50 p-4 rounded-lg">
              <span className="font-medium text-gray-700">Email</span>
              <span className="text-gray-600">{user.email}</span>
            </div>

            <div className="flex justify-between bg-gray-50 p-4 rounded-lg">
              <span className="font-medium text-gray-700">Phone</span>
              <span className="text-gray-600">
                {user.phone || "Not added"}
              </span>
            </div>

            <div className="flex justify-between bg-gray-50 p-4 rounded-lg">
              <span className="font-medium text-gray-700">Member Since</span>
              <span className="text-gray-600">
                {user.memberSince || "N/A"}
              </span>
            </div>
          </div>

          {/* Button (currently just UI) */}
          <div className="mt-8 text-center">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Edit Profile
            </button>
          </div>
        </div>
      </main>
    </>
  );
}

/**
 * Server-side data fetch (runs on every request)
 */
export const getServerSideProps: GetServerSideProps<ProfileProps> = async (
  context
) => {
  // 1) Check logged-in user via NextAuth session
  const session = await getServerSession(context.req, context.res, authOptions);

  if (!session || !session.user?.email) {
    // user login nathi → login page par redirect
    return {
      redirect: {
        destination: "/login",
        permanent: false,
      },
    };
  }

  // 2) MongoDB connect
  const db = await getDb();

  // 3) DB mathi current user find (email thi)
  const userDoc = await db
    .collection("users")
    .findOne({ email: session.user.email });

  if (!userDoc) {
    // user db ma j nathi → logout / login page
    return {
      redirect: {
        destination: "/login",
        permanent: false,
      },
    };
  }

  // 4) Safe data prepare
  const user = {
    name: userDoc.name || "",
    email: userDoc.email || "",
    phone: userDoc.phone || "",
    city: userDoc.city || "Ahmedabad, India",
    memberSince: userDoc.createdAt
      ? new Date(userDoc.createdAt).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "long",
        })
      : "",
  };

  return {
    props: {
      user,
    },
  };
};
