import { useQuery } from "@tanstack/react-query";
import { tableFeatures, useTable } from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { toggleSidebar } from "@/features/ui/uiSlice";
import { NameForm } from "@/components/NameForm";
import { SpendingChart } from "@/components/SpendingChart";

type Transaction = {
  name: string;
  amount: number;
};

const transactions: Array<Transaction> = [
  { name: "Coffee", amount: 700 },
  { name: "Tea", amount: 500 },
];

const features = tableFeatures({});

const columns: Array<ColumnDef<typeof features, Transaction>> = [
  {
    accessorKey: "name",
    header: "Beverage Name",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: (info) => info.getValue(),
  },
];

const fetchGreetings = () => [
  "hi",
  "hej",
  "Namaste",
  "Vadakkam",
  "Kem Cho",
  "KemonaChe",
  "Valekum asalam",
  "Ram Ram Kase Aahat",
];

export const Hello = () => {
  const { data, error, isError, isPending } = useQuery({
    queryKey: ["hello"],
    queryFn: fetchGreetings,
  });

  const table = useTable({ features, columns, data: transactions });
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);
  const dispatch = useAppDispatch();

  if (isPending) {
    return <h2>Data is Loading....</h2>;
  }

  if (isError) {
    return <h2>Error: {error.message}</h2>;
  }

  return (
    <div>
      <h2>hello world</h2>
      <p>Sidebar: {sidebarOpen ? "open" : "closed"}</p>
      <button onClick={() => dispatch(toggleSidebar())}>Toggle sidebar</button>
      <NameForm />
      <SpendingChart />
      {data.map((greet) => (
        <h3 key={greet}>{greet}</h3>
      ))}

      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getAllCells().map((cell) => (
                <td key={cell.id}>
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
