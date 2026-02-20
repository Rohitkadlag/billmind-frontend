import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function Layout() {
  return (
    <div className="h-screen flex">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden md:ml-[240px]">
        <Topbar />
        
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
