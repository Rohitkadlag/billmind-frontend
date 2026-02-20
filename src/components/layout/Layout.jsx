import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function Layout() {
  return (
    <div className="h-screen flex">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden md:ml-[220px]">
        <Topbar />
        
        <main className="flex-1 overflow-y-auto bg-slate-50 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
