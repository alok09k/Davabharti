import UserSidebar from './components/UserSidebar';

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center bg-gray-50  py-6 px-1">
      <div className="w-full max-w-7xl flex flex-col md:flex-col lg:flex-row  rounded-xl shadow-sm overflow-hidden border border-gray-100">
        {/* Sidebar */}
        <aside className="mt-0 lg:mt-6">
          <UserSidebar />
        </aside>

        {/* Main Content */}
        <main className=" bg-gray-50">{children}</main>
      </div>
    </div>
  );
}
