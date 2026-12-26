# My one-page notes

Keep this open while building. For practice, read the steps, close the file, write it, then compare.

## 1. useState: remember something in one component

Steps: value, setter.

```ts
const [page, setPage] = useState(1);
setPage(2); // new value
setPage((prev) => prev + 1); // based on the old value
```

In my project: `page`, `searchInput`, `checkedIds`.

## 2. useQuery: get data

Steps: key, fetch, show loading, error, data.

```ts
const { data, isPending, isError } = useQuery({
  queryKey: ["transactions", page], // everything the request depends on
  queryFn: async () => {
    const response = await fetch(`/api/transactions?page=${page}`);
    if (!response.ok) throw new Error("Request failed");
    return response.json();
  },
});
```

Remember: key changes, so it fetches again.

## 3. useMutation: change data

Steps: send, then refetch.

```ts
const queryClient = useQueryClient();

const deleteMutation = useMutation({
  mutationFn: async (ids: number[]) => {
    const response = await fetch("/api/transactions", {
      method: "DELETE",
      body: JSON.stringify(ids),
    });
    if (!response.ok) throw new Error("Delete failed");
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["transactions"] });
  },
});

deleteMutation.mutate([1, 2]); // runs only when I call it
```

## 4. Redux: share screen choices

Steps: slice (where it lives), read, ask to change.

```ts
// slice: the value and the ways to change it
const filtersSlice = createSlice({
  name: "filters",
  initialState: { status: "" },
  reducers: {
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
  },
});
export const { setStatus } = filtersSlice.actions; // for components
export default filtersSlice.reducer; // for the store

// in a component
const status = useAppSelector((state) => state.transactionFilter.status); // read
const dispatch = useAppDispatch();
dispatch(setStatus("pending")); // ask to change
```

Remember: a new slice must also be added to the store.

## Which one?

| Question | Use |
| --- | --- |
| Does it come from the server? | useQuery |
| Am I changing it on the server? | useMutation |
| Do several components need this screen choice? | Redux |
| Only this component needs it? | useState |
