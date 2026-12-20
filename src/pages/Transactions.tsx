import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Transaction, TransactionsResponse } from "@/types/finance";
import {
  createSortedRowModel,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { useDebounce } from "@/hooks/useDebounce";

const emptyList: Transaction[] = [];

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns,
});

const columns: Array<ColumnDef<typeof features, Transaction>> = [
  {
    accessorKey: "name",
    header: "Transaction Name",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "expenseType",
    header: "Expense Type",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: (info) => info.getValue(),
  },
];

export const Transactions = () => {
  const [searchInput, setSearchInput] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(3);

  const debounceSearch = useDebounce(searchInput, 500);

  const { data, isError, error, isPending } = useQuery({
    queryKey: ["transactions", page, pageSize],
    queryFn: async (): Promise<TransactionsResponse> => {
      const response = await fetch(
        `/api/transactions?page=${page}&pageSize=${pageSize}`,
      );
      if (!response.ok) {
        throw new Error("Request failed");
      }
      return response.json();
    },
  });

  const searchedItems = (data?.data ?? emptyList).filter((item) =>
    item.name.toLowerCase().includes(debounceSearch.toLowerCase()),
  );

  const lastPage = Math.ceil((data?.meta.total ?? 0) / pageSize);

  const table = useTable({
    features,
    columns,
    data: searchedItems,
  });

  if (isPending) {
    return <h2> Loading ♻️♻️♻️ .....</h2>;
  }

  if (isError) {
    return <h2>{error.message} </h2>;
  }
  return (
    <>
      <label>Search Transactions</label>
      <input
        type="text"
        value={searchInput}
        placeholder="Enter text u need to search for..."
        onChange={(e) => setSearchInput(e.target.value)}
      />

      <button onClick={() => setSearchInput("")}>ClearFilter</button>

      {searchedItems.length === 0 ? (
        <h3>No Transactiosn Found</h3>
      ) : (
        <div>
          <table>
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id}>
                      {header.isPlaceholder ? null : (
                        <>
                          <table.FlexRender header={header} />
                          <button
                            disabled={header.column.getIsSorted() === "asc"}
                            onClick={() => header.column.toggleSorting(false)}
                          >
                            🔼
                          </button>
                          <button
                            disabled={header.column.getIsSorted() === "desc"}
                            onClick={() => header.column.toggleSorting(true)}
                          >
                            {" "}
                            🔽
                          </button>
                        </>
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
          <button
            disabled={page === 1}
            onClick={() =>
              setPage((prev) => {
                if (prev === 1) {
                  return 1;
                }
                return prev - 1;
              })
            }
          >
            Previous
          </button>
          <button
            disabled={page === lastPage}
            onClick={() =>
              setPage((prev) => {
                if (prev === lastPage) {
                  return lastPage;
                }
                return prev + 1;
              })
            }
          >
            Next
          </button>
          <label>
            Select number of rows on each page
            <select
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              value={pageSize}
            >
              <option value="3">3</option>
              <option value="6">6</option>
            </select>
          </label>
        </div>
      )}
    </>
  );
};
