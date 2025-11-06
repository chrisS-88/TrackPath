import ProviderCard from "../components/ProviderCard";
import Sidebar from "../components/Sidebar";
import StudentCard from "../components/StudentCard";

function Dashboard() {
  return (
    <main className="flex w-full">
      <Sidebar />
      <section className="w-7/12 h-screen overflow-scroll">
        <div className="border-r">
          <h2 className="text-center py-4 text-lg uppercase">Students</h2>
          <div className="grid grid-cols-2 gap-5 p-5">
            <StudentCard />
          </div>
        </div>
      </section>
      <section className="w-3/12 h-screen overflow-scroll">
        <div className="border-r">
          <h2 className="text-center py-4 text-lg uppercase">Providers</h2>
          <div className="flex flex-col gap-5 p-5">
            <ProviderCard />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
