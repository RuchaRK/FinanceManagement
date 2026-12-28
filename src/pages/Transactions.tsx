import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Transaction, TransactionsResponse } from "@/types/finance";
import { tableFeatures, useTable, type ColumnDef } from "@tanstack/react-table";
import { useDebounce } from "@/hooks/useDebounce";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import {
  setStatus,
  setCategory,
  setDateFrom,
  setDateTo,
} from "../features/transactionFilters";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clearMessage, showMessage } from "@/features/notifications";

const emptyList: Transaction[] = [];

const features = tableFeatures({});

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

  const [sortBy, setSortBy] = useState("amount");

  const [sortDirection, setsortDirection] = useState("asc");

  const status = useAppSelector((state) => state.transactionFilter.status);

  const category = useAppSelector((state) => state.transactionFilter.category);

  const dateFrom = useAppSelector((state) => state.transactionFilter.dateFrom);

  const dateTo = useAppSelector((state) => state.transactionFilter.dateTo);

  const message = useAppSelector((state) => state.notify.message);

  const debounceSearch = useDebounce(searchInput, 500);

  const dispatch = useAppDispatch();
  const [checkedIds, setCheckedIds] = useState<number[]>([]);

  const { data, isError, error, isPending } = useQuery({
    queryKey: [
      "transactions",
      page,
      pageSize,
      debounceSearch,
      sortBy,
      sortDirection,
      status,
      category,
      dateFrom,
      dateTo,
    ],
    queryFn: async (): Promise<TransactionsResponse> => {
      const response = await fetch(
        `/api/transactions?page=${page}&pageSize=${pageSize}&searchData=${debounceSearch}&sortBy=${sortBy}&sortDirection=${sortDirection}&status=${status}&category=${category}&dateFrom=${dateFrom}&dateTo=${dateTo}`,
      );
      if (!response.ok) {
        throw new Error("Request failed");
      }
      return response.json();
    },
  });

  const lastPage = Math.ceil((data?.meta.total ?? 0) / pageSize);

  const table = useTable({
    features,
    columns,
    data: data?.data ?? emptyList,
  });

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (ids: number[]) => {
      const response = await fetch("/api/transactions", {
        method: "DELETE",
        body: JSON.stringify(ids),
      });
      if (!response.ok) {
        throw new Error("Delete Failed");
      }
    },
    onSuccess: (_, ids) => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      setCheckedIds([]);

      dispatch(showMessage(`Rows Deleted - ${ids.length}`));
    },
  });

  const completeMutation = useMutation({
    mutationFn: async (ids: number[]) => {
      const response = await fetch("/api/transactions", {
        method: "PATCH",
        body: JSON.stringify({ ids, status: "completed" }),
      });
      if (!response.ok) {
        throw new Error("Changing status failed");
      }
    },
    onSuccess: (_, ids) => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      setCheckedIds([]);
      dispatch(showMessage("Rows Completed - " + ids.length));
    },
  });

  useEffect(() => {
    const timer = setTimeout(() => dispatch(clearMessage()), 3000);
    return () => clearTimeout(timer);
  }, [message, dispatch]);

  if (isPending) {
    return <h2> Loading ♻️♻️♻️ .....</h2>;
  }

  if (isError) {
    return <h2>{error.message} </h2>;
  }

  const pageIds = data.data.map((item) => item.id);
  const allSelected =
    pageIds.length > 0 && pageIds.every((id) => checkedIds.includes(id));

  return (
    <>
      <label>Search Transactions</label>
      <input
        type="text"
        value={searchInput}
        placeholder="Enter text u need to search for..."
        onChange={(e) => {
          setSearchInput(e.target.value);
          setPage(1);
        }}
      />

      <button
        onClick={() => {
          setSearchInput("");
          setPage(1);
          dispatch(clearMessage());
        }}
      >
        ClearFilter
      </button>

      <div>
        <table>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                <th>
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={() => setCheckedIds(allSelected ? [] : pageIds)}
                  />
                </th>
                {headerGroup.headers.map((header) => (
                  <th key={header.id}>
                    {header.isPlaceholder ? null : (
                      <>
                        <table.FlexRender header={header} />

                        {(header.column.id === "name" ||
                          header.column.id === "amount") && (
                          <>
                            <button
                              disabled={
                                sortBy === header.column.id &&
                                sortDirection === "asc"
                              }
                              onClick={() => {
                                setsortDirection("asc");
                                setSortBy(header.column.id);
                                setPage(1);
                              }}
                            >
                              🔼
                            </button>
                            <button
                              disabled={
                                sortBy === header.column.id &&
                                sortDirection === "desc"
                              }
                              onClick={() => {
                                setsortDirection("desc");
                                setSortBy(header.column.id);
                                setPage(1);
                              }}
                            >
                              🔽
                            </button>
                          </>
                        )}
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
                <td>
                  <input
                    type="checkbox"
                    checked={checkedIds.includes(row.original.id)}
                    onChange={() =>
                      setCheckedIds((prev) =>
                        prev.includes(row.original.id)
                          ? prev.filter((id) => id !== row.original.id)
                          : [...prev, row.original.id],
                      )
                    }
                  />
                </td>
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
        <label>
          Enter start date
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              dispatch(setDateFrom(e.target.value));
              setPage(1);
            }}
          />
        </label>
        <label>
          Enter end date
          <input
            type="date"
            value={dateTo}
            onChange={(e) => {
              dispatch(setDateTo(e.target.value));
              setPage(1);
            }}
          />
        </label>

        <label>
          Status
          <select
            onChange={(e) => {
              dispatch(setStatus(e.target.value));
              setPage(1);
            }}
            value={status}
          >
            <option value="">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </label>

        <label>
          Category
          <select
            onChange={(e) => {
              dispatch(setCategory(e.target.value));
              setPage(1);
            }}
            value={category}
          >
            <option value="">All</option>
            <option value="Health">Health</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Food">Food</option>
            <option value="Bills">Bills</option>
          </select>
        </label>
        <button
          onClick={() => {
            dispatch(setStatus(""));
            dispatch(setCategory(""));
            dispatch(setDateFrom(""));
            dispatch(setDateTo(""));
            setPage(1);
          }}
        >
          Clear filter
        </button>
        <h3>{checkedIds.length} rows selected.</h3>
        {message && <p>{message}</p>}
        <button
          disabled={checkedIds.length === 0 || deleteMutation.isPending}
          onClick={() => {
            deleteMutation.mutate(checkedIds);
          }}
        >
          Delete the selected rows.
        </button>
        <button
          disabled={checkedIds.length === 0 || completeMutation.isPending}
          onClick={() => completeMutation.mutate(checkedIds)}
        >
          Mark as completed
        </button>
      </div>
    </>
  );
};
