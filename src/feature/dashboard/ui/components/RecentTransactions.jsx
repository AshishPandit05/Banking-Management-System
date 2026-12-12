import { ArrowDown, Zap, Send } from "lucide-react";

const transactions = [
  {
    title: "Salary Credit",
    date: "Nov 29, 2026",
    amount: "+₹80,000",
    type: "income",
    icon: ArrowDown,
  },
  {
    title: "Electricity Bill",
    date: "Nov 27, 2026",
    amount: "−₹2,450",
    type: "expense",
    icon: Zap,
  },
  {
    title: "UPI Transfer",
    date: "Nov 26, 2026",
    amount: "−₹5,000",
    type: "transfer",
    icon: Send,
  },
];

const RecentTransactions = () => {
  return (
    <div className="h-full rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-950">Recent Transactions</h2>

        <button className="text-sm font-semibold text-blue-600 hover:text-blue-800">
          View All
        </button>
      </div>

      <div>
        {transactions.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`flex items-center justify-between gap-3 py-3 ${
                index !== transactions.length - 1
                  ? "border-b border-slate-100"
                  : ""
              }`}
            >
              <div className="flex min-w-0 items-center gap-4">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                    item.type === "income"
                      ? "bg-green-50 text-green-600"
                      : item.type === "expense"
                        ? "bg-orange-50 text-orange-500"
                        : "bg-red-50 text-red-500"
                  }`}
                >
                  <Icon size={25} strokeWidth={2.3} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-bold text-gray-950">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{item.date}</p>
                </div>
              </div>

              <p
                className={`shrink-0 text-base font-bold ${
                  item.type === "income" ? "text-green-600" : "text-red-600"
                }`}
              >
                {item.amount}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentTransactions;
