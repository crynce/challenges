import React from "react";
import { useLocation } from "react-router-dom";
import { NAV_ITEMS } from "../constants";
import Card from "@/components/Card";

const Dashboard: React.FC = () => {
  const location = useLocation();
  const currentItem =
    NAV_ITEMS.find((item) => item.path === location.pathname) || NAV_ITEMS[0];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white transition-colors">
          {currentItem.label}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 transition-colors">
          Ready for your custom implementation in this container.
        </p>
      </header>

      <div>
        <Card />
      </div>
    </div>
  );
};

export default Dashboard;
