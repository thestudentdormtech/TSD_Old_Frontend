import { Outlet } from "react-router-dom";
import ProviderSidebar from "./ProviderSidebar";

export default function ProviderLayout() {
    return (
        <div className="flex">
            <ProviderSidebar />

            {/* MAIN CONTENT */}
            <main className="ml-64 w-full min-h-screen bg-gray-50 p-6">
                <Outlet />
            </main>
        </div>
    );
}
