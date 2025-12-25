import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { isAuth } = useAuth();

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-semibold">
          Atlas Dashboard
        </h1>
        <p className="mt-2 text-zinc-500">
          Welcome back, {isAuth.email}
        </p>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "Active Clusters",
            "Total Messages",
            "Connected Users",
          ].map((title, i) => (
            <div
              key={i}
              className="bg-lightCard dark:bg-darkCard rounded-xl p-6 border border-zinc-200 dark:border-white/10 hover:border-mongoGreen transition"
            >
              <p className="text-sm text-zinc-500">{title}</p>
              <h2 className="text-2xl font-semibold mt-2">
                {Math.floor(Math.random() * 100)}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
