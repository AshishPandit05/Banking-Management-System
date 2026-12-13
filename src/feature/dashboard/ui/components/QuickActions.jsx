import { ArrowLeftRight, Plus, FileText, Landmark } from "lucide-react";

const actions = [
  {
    title: "Send Money",
    icon: ArrowLeftRight,
  },
  {
    title: "Add Money",
    icon: Plus,
  },
  {
    title: "Download Statement",
    icon: FileText,
  },
  {
    title: "Manage Accounts",
    icon: Landmark,
  },
];

const QuickActions = () => {
  return (
    <div className="h-full rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="mb-7 text-xl font-bold text-gray-950">Quick Actions</h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <div
              key={action.title}
              className="flex min-h-32.5 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-center transition hover:border-blue-300 hover:bg-blue-50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Icon size={25} strokeWidth={2.2} />
              </div>

              <p className="text-sm font-medium leading-tight text-gray-900">
                {action.title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;
