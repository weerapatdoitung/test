//src/app/dashboard/page.tsx

"use client";


import { useEffect, useMemo, useState } from "react";
import {
  Container, Title, Button, Group, ActionIcon, Text, Modal,
  TextInput, Textarea, NumberInput, Box, Badge, Tooltip, Stack, Center, Select, ComboboxItem, FileInput, Image, Avatar
} from "@mantine/core";
import {
  MantineReactTable, useMantineReactTable,
  type MRT_ColumnDef, type MRT_Row, type MRT_SortingState,
  type MRT_PaginationState, type MRT_ColumnFiltersState,
} from "mantine-react-table";
import {
  IconEdit, IconCheck, IconX, IconPlus, IconRefresh,
  IconDownload, IconTrash, IconPrinter, IconPhoto,
} from "@tabler/icons-react";

import { notifications } from "@mantine/notifications";
import { modals } from "@mantine/modals";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Product, ProductFormValues, productSchema } from "./types";
import { handleExportRows, handlePrintRows } from "@/app/dashboard/productUtils";
import SummaryCards from "./components/SummaryCards";

// // Server Actions
// import {
//   createProductAction, updateProductAction,
//   deleteProductAction, getProductsAction,
//   getCategoriesAction, createCategoryAction
// } from "../actions";

// api go lang
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";



// ---------------- Component ----------------
export default function DashboardPage() {
  // Data States
  const [data, setData] = useState<Product[]>([]);
  const [totalRowCount, setTotalRowCount] = useState(0);

  const [categoryOptions, setCategoryOptions] = useState<{ value: string; label: string }[]>([]);
  const [categoryFilterOptions, setCategoryFilterOptions] = useState<string[]>([]);

  // Table States
  const [isLoading, setIsLoading] = useState(true);
  const [isRefetching, setIsRefetching] = useState(false);
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState<MRT_ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<MRT_SortingState>([]);
  const [pagination, setPagination] = useState<MRT_PaginationState>({ pageIndex: 0, pageSize: 10 });
  const [grouping, setGrouping] = useState<string[]>([]);

  // Modal States
  const [opened, setOpened] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);


  // search slot add new category
  const [searchValue, setSearchValue] = useState("");

  // Form Setup
  const { control, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { name: "", description: "", price: 0 },
  });







  // categories for Select options
  useEffect(() => {

    const fetchCategories = async () => {
      const res = await fetch(`${API_URL}/categories`);
      const cats = await res.json();

      setCategoryOptions(cats.map((c) => ({ value: String(c.id), label: c.name })));

      setCategoryFilterOptions(cats.map((c) => c.name));
    };
    fetchCategories();
  }, []);


  useEffect(() => {
    let isCancelled = false;
    const fetchData = async () => {
      if (!data.length) setIsLoading(true);
      else setIsRefetching(true);

      try {
        const query = new URLSearchParams();


        query.append("page", String(pagination.pageIndex + 1));
        query.append("pageSize", String(pagination.pageSize));

        if (globalFilter) query.append("search", globalFilter);

        // จัดการ Sort (เรียงลำดับ)
        if (sorting.length) {
          query.append("sortBy", sorting[0].id);
          query.append("sortOrder", sorting[0].desc ? "desc" : "asc");
        }

        // จัดการ Filter (กรองคอลัมน์)
        if (columnFilters.length) {
          query.append("filters", JSON.stringify(columnFilters));
        }

        // ยิง API
        const res = await fetch(`${API_URL}/products?${query.toString()}`);
        const result = await res.json();

        if (isCancelled) return;

        // บันทึกข้อมูลลง State
        setData((result?.data || []) as Product[]);
        setTotalRowCount(result?.total ?? 0);

      } catch (error) {
        if (!isCancelled) {
          console.error(error);
          notifications.show({ title: "Error", message: "Error fetching products", color: "red" });
        }
      } finally {
        if (!isCancelled) { setIsLoading(false); setIsRefetching(false); }
      }
    };

    const t = setTimeout(fetchData, 300);
    return () => { isCancelled = true; clearTimeout(t); };
  }, [globalFilter, columnFilters, sorting, pagination]);







  // Columns header !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  const columns = useMemo<MRT_ColumnDef<Product>[]>(() => [

    // ID header
    { accessorKey: "id", header: "ID", size: 250, enableEditing: false },


    // Category header
    {
      accessorKey: "category.name",
      header: "Category",
      size: 300,

      enableSorting: false,
      filterVariant: 'select',
      mantineFilterSelectProps: {
        data: categoryFilterOptions,
        placeholder: 'Filter by Category'
      },

      Cell: ({ cell }) => (
        <Badge variant="dot" color="grape" size="md">
          {cell.getValue<string>() || "Uncategorized"}
        </Badge>
      ),
    },



    // name header
    {
      accessorKey: "name", header: "Product Name", size: 280,
      Cell: ({ cell }) => <Text truncate>{cell.getValue<string>()}</Text>,
    },


    //description header
    {
      accessorKey: "description", header: "Description", size: 300,
      Cell: ({ cell }) => <Text truncate>{cell.getValue<string>()}</Text>,
    },


    // price header
    {
      accessorKey: "price", header: "Price", size: 200,
      filterVariant: "range-slider",
      mantineFilterRangeSliderProps: { min: 0, max: 100000, label: (v) => `${v} ฿` },

      Cell: ({ cell }) => (
        <Badge color="blue" variant="light" size="lg">
          {(cell.getValue<number>() ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2 })} ฿
        </Badge>
      ),
    },



    // image header
    {
      accessorKey: "image",
      header: "Image",
      size: 150,
      enableSorting: false,
      enableColumnFilter: false,
      Cell: ({ cell }) => {
        const img = cell.getValue<string>();
        // สร้างตัวแปร URL
        const imageUrl = img ? `http://localhost:8080/uploads/${img}` : null;

        return imageUrl ? (
          <Image
            src={imageUrl}
            w={50} h={50} radius="md" fit="cover"
            fallbackSrc="https://placehold.co/50x50?text=No+Img"
          />
        ) : (
          <Avatar radius="md" size={50}><IconPhoto size={24} /></Avatar>
        );
      },
    },


    // created at header
    {
      accessorKey: "created_at", header: "Created At", size: 250,
      filterVariant: "date-range",
      accessorFn: (row) => (row.created_at ? new Date(row.created_at) : null),
      Cell: ({ cell }) => {
        const v = cell.getValue<Date>();
        return v ? v.toLocaleString("th-TH", { dateStyle: 'medium', timeStyle: 'short' }) : "-";
      },
    },

  ], [categoryFilterOptions]);




  // ---------------- Handlers ----------------

  const handleCreateCategory = async (customName: string) => {
    const name = customName;

    if (!name || name.trim() === "") return;

    // เช็คชื่อซ้ำ
    const isDuplicate = categoryOptions.some(
      (cat) => (cat.label || "").toLowerCase() === name.trim().toLowerCase()
    );

    if (isDuplicate) {
      alert(`"${name}" already exists!`); // แก้คำผิดภาษาอังกฤษให้นิดนึงครับ
      return;
    }

    try {
      const res = await fetch(`${API_URL}/categories`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
      });

      if (!res.ok) throw new Error("Create Failed");
      const newCat = await res.json();

      // สร้าง Object สำหรับใส่ใน Select
      const newItem = { value: String(newCat.id), label: newCat.name };

      setCategoryOptions((prev) => [...prev, newItem]);

      // (Optional) เพิ่มลงใน Filter ของตารางด้วยก็ได้
      setCategoryFilterOptions((prev) => [...prev, newCat.name].sort());

      setValue("categoryId", newCat.id);

      setSearchValue("");

      notifications.show({ title: "Success", message: `สร้าง "${newCat.name}" เรียบร้อย`, color: "green", icon: <IconCheck /> });

    } catch (e) {
      console.error(e);
      notifications.show({ title: "Error", message: "สร้างหมวดหมู่ไม่สำเร็จ", color: "red", icon: <IconX /> });
    }
  };


  const onSubmit = async (values: ProductFormValues) => {
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("description", values.description || "");
      formData.append("price", String(values.price));
      formData.append("categoryId", String(values.categoryId || ""));

      if (values.image) {
        formData.append("image", values.image);
      }

      if (editId) {
        // แก้ไข (PUT)
        await fetch(`${API_URL}/products/${editId}`, {
          method: "PUT",
          body: formData
        });
      } else {
        // สร้างใหม่ (POST)
        await fetch(`${API_URL}/products`, {
          method: "POST",
          body: formData
        });
      }

      setOpened(false); setEditId(null); reset();
      setPagination((p) => ({ ...p, pageIndex: 0 }));
    } catch (e) {
      console.error(e);
      notifications.show({ title: "Error", message: "Cannot save product", color: "red", icon: <IconX /> });
    }
  };



  // delete function
  const handleDelete = (product: Product) => {
    modals.openConfirmModal({
      title: "Delete Product",
      centered: true,
      children: <Text size="sm">Delete <b>{product.name}</b> ?</Text>,
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: async () => {
        await fetch(`${API_URL}/products/${product.id}`, { method: "DELETE" });
        notifications.show({ title: "Deleted", message: "Delete Success", color: "red", icon: <IconTrash /> });
        setPagination((p) => ({ ...p }));
      },
    });
  };



  // handle delete function
  const handleDeleteSelected = (rows: MRT_Row<Product>[]) => {
    const ids = rows.map((r) => r.original.id);
    modals.openConfirmModal({
      title: "Delete Multiple", centered: true,
      children: <Text size="sm">Delete <b>{ids.length}</b> items?</Text>,
      labels: { confirm: `Delete ${ids.length}`, cancel: "Cancel" }, confirmProps: { color: "red" },

      onConfirm: async () => {
        await Promise.all(ids.map(id =>
          fetch(`${API_URL}/products/${id}`, { method: "DELETE" })
        ));
        notifications.show({ title: "Success", message: "Delete Success", color: "green", icon: <IconCheck /> });
        setRowSelection({});
        setPagination((p) => ({ ...p }));
      },
    });
  };



  //opne add function
  const openAdd = () => { setEditId(null); reset({ name: "", description: "", price: 0 }); setOpened(true); };



  const openEdit = (row: MRT_Row<Product>) => {
    const p = row.original;
    setEditId(p.id);
    setValue("name", p.name);
    setValue("description", p.description || "");
    setValue("price", Number(p.price));
    setValue("categoryId", Number(p.categoryId));
    setValue("image", null);

    setOpened(true);
  };





  // Calculations for sumarycard 3 card  
  const totalProducts = data.length;
  const totalPrice = data.reduce((sum, item) => sum + item.price, 0);
  const averagePrice = totalProducts > 0 ? totalPrice / totalProducts : 0;
  const maxPrice = data.length > 0 ? Math.max(...data.map(p => p.price)) : 0;





  // ---------------- Table Config ---------------- 
  const table = useMantineReactTable({
    columns,
    data,


    getRowId: (row) => String(row.id),

    layoutMode: "grid",
    memoMode: "cells",
    enableColumnPinning: true, enableColumnDragging: true, enableColumnOrdering: true,
    enableColumnFilters: true, manualFiltering: true, manualPagination: true, manualSorting: true,
    rowCount: totalRowCount, enableColumnFilterModes: true, enableGrouping: true, enableGlobalFilter: true,
    positionGlobalFilter: "right",
    onGlobalFilterChange: (v) => {
      const val = typeof v === "function" ? v(globalFilter) : v;
      setPagination((p) => ({ ...p, pageIndex: 0 }));
      setGlobalFilter((val ?? "").toString().trim());
    },
    onColumnFiltersChange: setColumnFilters, onPaginationChange: setPagination,
    onSortingChange: setSorting, onRowSelectionChange: setRowSelection, onGroupingChange: setGrouping,

    state: { globalFilter, columnFilters, pagination, sorting, isLoading, showProgressBars: isRefetching, rowSelection, grouping },

    mantineTableProps: { withTableBorder: true, highlightOnHover: true },
    mantinePaperProps: { withBorder: true, shadow: "sm" },
    enableStickyHeader: true, mantineTableContainerProps: { style: { position: "relative" } },


    enableRowSelection: true,
    selectAllMode: 'page',
    enableHiding: true,
    enableDensityToggle: true,
    enableFullScreenToggle: true,
    initialState: { showColumnFilters: true, density: "xs", columnPinning: { left: ["mrt-row-expand", "mrt-row-select"] } },




    // ------------------------------------- Custom Actions Toolbar -------------------------------------
    renderTopToolbarCustomActions: ({ table }) => {

      const selectedRows = table.getSelectedRowModel().rows;
      const hasSelection = selectedRows.length > 0;

      return (
        <Group gap="xs">

          <Tooltip label="Create New Product"><ActionIcon variant="filled" color="green" size="lg" onClick={openAdd}><IconPlus size={18} /></ActionIcon></Tooltip>

          <Tooltip label="Refresh"><ActionIcon variant="filled" color="grey" size="lg" onClick={() => setPagination((p) => ({ ...p }))}><IconRefresh size={18} /></ActionIcon></Tooltip>

          <Tooltip label="Export All"><ActionIcon variant="filled" color="green" size="lg" onClick={() => handleExportRows(table.getRowModel().rows)}><IconDownload size={18} /></ActionIcon></Tooltip>

          <Tooltip label="Export Selected">
            <ActionIcon variant="filled" color="teal" size="lg" disabled={!hasSelection} onClick={() => handleExportRows(selectedRows)}><IconDownload size={18} /></ActionIcon>
          </Tooltip>

          <Tooltip label="Delete Selected">
            <ActionIcon variant="filled" color="red" size="lg" disabled={!hasSelection} onClick={() => handleDeleteSelected(selectedRows)}><IconTrash size={18} /></ActionIcon>
          </Tooltip>

          <Tooltip label="Print Current Page"><ActionIcon variant="filled" color="yellow" size="lg" onClick={() => handlePrintRows(table.getRowModel().rows)}><IconPrinter size={18} /></ActionIcon></Tooltip>
        </Group >
      );
    },




    // Row Actions
    enableRowActions: true,
    positionActionsColumn: "last",

    displayColumnDefOptions: {
      'mrt-row-actions': {
        size: 100,
        header: 'Actions',
      },
    },


    // ------------------------ row actions button on right side ------------------------
    renderRowActions: ({ row }) => (
      <Group gap="xs" wrap="nowrap">
        <Tooltip label="Edit"><ActionIcon variant="subtle" color="blue" onClick={() => openEdit(row)}><IconEdit size={18} /></ActionIcon></Tooltip>
        <Tooltip label="Delete"><ActionIcon variant="subtle" color="red" onClick={() => handleDelete(row.original)}><IconTrash size={18} /></ActionIcon></Tooltip>
      </Group>
    ),
  });

  // ---------------------- Render summary card  ---------------------------
  return (
    <Container fluid py="xl">

      {/* Summary Cards */}
      <SummaryCards
        totalProducts={totalProducts}
        averagePrice={averagePrice}
        maxPrice={maxPrice}
        data={data}
      />


      {/* ---------------------------------- */}






      {/* Table */}
      <MantineReactTable table={table} />




      {/* -------------------------- Modal --------------------------*/}


      <Modal opened={opened} onClose={() => setOpened(false)} title={editId ? "Edit Product" : "Add Product"} centered>
        <form onSubmit={handleSubmit(onSubmit)}>

          {/*  ID */}
          <Controller
            name="name" control={control} render={({ field }) => <TextInput label="Name" withAsterisk error={errors.name?.message} mb="md" {...field} />} />


          {/* Add Category Controller */}
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => {

              const exactMatch = categoryOptions.some(
                (item) => (item.label || "").toLowerCase() === (searchValue || "").toLowerCase().trim()
              );

              const showCreateOption = searchValue.trim().length > 0 && !exactMatch;

              const selectData = showCreateOption"use client";


              import { useMemo, useState } from "react";
              import {
                Container,
                Title,
                Text,
                Badge,
                Button,
                Group,
                ActionIcon,
                Stack,
                Modal,
                TextInput,
                ScrollArea,
                Popover,
                Code,
                Divider,
                Grid,
                Box,
                Tooltip,
              } from "@mantine/core";
              import {
                MantineReactTable,
                useMantineReactTable,
                type MRT_ColumnDef,
                type MRT_SortingState,
                type MRT_PaginationState,
                type MRT_ColumnFiltersState,
              } from "mantine-react-table";
              import {
                IconEdit,
                IconCheck,
                IconX,
                IconPhoto,
                IconFileText,
                IconRefresh,
                IconDownload,
                IconTrash,
                IconPrinter,
                IconPlus,
              } from "@tabler/icons-react";
              import { useDisclosure } from "@mantine/hooks";
              import { notifications } from "@mantine/notifications";


              interface SubTestCase {
                caseId: string;
                label: string;
                username: string;
                password: string;
                status: "idle" | "running" | "passed" | "failed";
                logs: string[];
                screenshotBefore?: string;
                screenshotAfter?: string;
              }

              interface TestRunRow {
                no: number;
                project: string;
                subgroup: string;
                cases: SubTestCase[];
              }

              // --- 3. Mock Data ---
              const createInitialData = (): TestRunRow[] => {
                return [
                  {
                    no: 1,
                    project: "https://mylearning.com",
                    subgroup: "Test Login Module",
                    cases: [
                      {
                        caseId: "success_success",
                        label: "✅ User ถูก / Pass ถูก",
                        username: "admin",
                        password: "password123",
                        status: "passed",
                        logs: ["Open URL", "Fill User", "Click Login", "Found Portal"],
                        screenshotBefore: "https://placehold.co/100x60?text=Before1",
                        screenshotAfter: "https://placehold.co/100x60/green/white?text=Success",
                      },
                      {
                        caseId: "success_fail",
                        label: "❌ User ถูก / Pass ผิด",
                        username: "admin",
                        password: "wrongpass",
                        status: "passed",
                        logs: ["Open URL", "Fill User (Wrong)", "Error Msg Shown"],
                        screenshotBefore: "https://placehold.co/100x60?text=Before2",
                        screenshotAfter: "https://placehold.co/100x60/orange/white?text=ErrorMsg",
                      },
                      {
                        caseId: "fail_success",
                        label: "❌ User ผิด / Pass ถูก",
                        username: "ghost",
                        password: "password123",
                        status: "failed",
                        logs: ["Open URL", "Fill Ghost", "System Crash 500"],
                        screenshotBefore: "https://placehold.co/100x60?text=Before3",
                        screenshotAfter: "https://placehold.co/100x60/red/white?text=Crash",
                      },
                      {
                        caseId: "fail_fail",
                        label: "❌ ผิดทั้งคู่",
                        username: "ghost",
                        password: "wrong",
                        status: "idle",
                        logs: [],
                      },
                    ],
                  },
                  // สร้างข้อมูลหลอกเพิ่ม เพื่อให้เห็น Pagination
                  {
                    no: 2,
                    project: "https://hr-portal.com",
                    subgroup: "Test HR Login",
                    cases: [],
                  }
                ];
              };

              export default function LoginTestSuitePage() {


                const [data, setData] = useState<TestRunRow[]>(createInitialData());

                const [isEditOpened, { open: openEdit, close: closeEdit }] = useDisclosure(false);
                const [editingRow, setEditingRow] = useState<TestRunRow | null>(null);

                const [globalFilter, setGlobalFilter] = useState("");
                const [columnFilters, setColumnFilters] = useState<MRT_ColumnFiltersState>([]);
                const [sorting, setSorting] = useState<MRT_SortingState>([]);
                const [pagination, setPagination] = useState<MRT_PaginationState>({ pageIndex: 0, pageSize: 10 });
                const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});


                // --- Columns Configuration ---
                const columns = useMemo<MRT_ColumnDef<TestRunRow>[]>(
                  () => [
                    {
                      accessorKey: "no",
                      header: "No.",
                      size: 70,
                    },
                    {
                      accessorKey: "project",
                      header: "Project",
                      size: 150,
                      Cell: ({ cell }) => <Text c="blue" td="underline">{cell.getValue<string>()}</Text>,
                    },
                    {
                      accessorKey: "subgroup",
                      header: "Subgroup",
                      size: 120,
                    },

                    {
                      id: "scenario",
                      header: "Test Scenario (User/Pass)",
                      size: 300,
                      mantineTableBodyCellProps: { style: { padding: 0 } },
                      Cell: ({ row }) => (
                        <Stack gap={0}>
                          {row.original.cases?.map((c, i) => (
                            <Box
                              key={i}
                              p="xs"
                              style={{ borderBottom: "1px dashed #dee2e6", height: 80, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
                            >
                              <Text size="sm" fw={700}>{c.label}</Text>
                              <Group gap={6} mt={4}>
                                <Badge variant="outline" color="gray" size="sm">{c.username}</Badge>
                                <Text size="xs" c="dimmed">/</Text>
                                <Badge variant="outline" color="gray" size="sm">******</Badge>
                              </Group>
                            </Box>
                          ))}
                        </Stack>
                      ),
                    },
                    // Result Column
                    {
                      id: "result",
                      header: "Result & Log",
                      size: 150,
                      mantineTableBodyCellProps: { style: { padding: 0 } },
                      Cell: ({ row }) => (
                        <Stack gap={0}>
                          {row.original.cases?.map((c, i) => (
                            <Group
                              key={i}
                              justify="space-between"
                              p="xs"
                              style={{ borderBottom: "1px dashed #dee2e6", height: 80 }}
                            >
                              {c.status === "passed" && <Badge color="green" size="sm" leftSection={<IconCheck size={10} />}>Success</Badge>}
                              {c.status === "failed" && <Badge color="red" size="sm" leftSection={<IconX size={10} />}>Fail</Badge>}
                              {c.status === "running" && <Badge color="yellow" size="sm">Run...</Badge>}
                              {c.status === "idle" && <Badge color="gray" size="sm">Idle</Badge>}

                              <Popover width={300} position="bottom" withArrow shadow="md">
                                <Popover.Target>
                                  <ActionIcon size="sm" variant="subtle" color="blue" disabled={c.status === 'idle'}>
                                    <IconFileText size={16} />
                                  </ActionIcon>
                                </Popover.Target>
                                <Popover.Dropdown>
                                  <Text size="xs" fw={700} mb="xs">Execution Logs:</Text>
                                  <ScrollArea h={100}>
                                    <Code block>{c.logs.join("\n")}</Code>
                                  </ScrollArea>
                                </Popover.Dropdown>
                              </Popover>
                            </Group>
                          ))}
                        </Stack>
                      ),
                    },
                    // Evidence Column
                    {
                      id: "photo",
                      header: "Evidence",
                      size: 150,
                      mantineTableBodyCellProps: { style: { padding: 0 } },
                      Cell: ({ row }) => (
                        <Stack gap={0}>
                          {row.original.cases?.map((c, i) => (
                            <Group
                              key={i}
                              justify="center"
                              align="center"
                              style={{ borderBottom: "1px dashed #dee2e6", height: 80 }}
                            >
                              {c.screenshotBefore ? (
                                <ActionIcon component="a" href={c.screenshotBefore} target="_blank" variant="light" color="gray" size="sm">
                                  <Text size="xs">B</Text>
                                </ActionIcon>
                              ) : <Text size="xs" c="dimmed">-</Text>}
                              <Text size="xs" c="dimmed"></Text>
                              {c.screenshotAfter ? (
                                <ActionIcon component="a" href={c.screenshotAfter} target="_blank" variant="light" color="blue" size="sm">
                                  <IconPhoto size={14} />
                                </ActionIcon>
                              ) : <Text size="xs" c="dimmed">-</Text>}
                            </Group>
                          ))}
                        </Stack>
                      )
                    },
                  ],
                  []
                );


                //--------------------------table---------------------------------


                const table = useMantineReactTable({
                  columns,
                  data,

                  getRowId: (row) => String(row.no), // ใช้ 'no' แทน ID
                  layoutMode: "grid",

                  enableColumnPinning: true,
                  enableColumnDragging: true,
                  enableColumnOrdering: true,
                  enableColumnFilters: true,
                  enableGlobalFilter: true,
                  enableGrouping: true,
                  enableRowSelection: true,
                  enableHiding: true,
                  enableDensityToggle: true,
                  enableFullScreenToggle: true,


                  manualFiltering: false,
                  manualPagination: false,
                  manualSorting: false,

                  positionGlobalFilter: "right",
                  selectAllMode: 'page',

                  onGlobalFilterChange: setGlobalFilter,
                  onColumnFiltersChange: setColumnFilters,
                  onPaginationChange: setPagination,
                  onSortingChange: setSorting,
                  onRowSelectionChange: setRowSelection,

                  state: {
                    globalFilter,
                    columnFilters,
                    pagination,
                    sorting,
                    rowSelection
                  },

                  // Styling
                  mantineTableProps: { withTableBorder: true, highlightOnHover: true },
                  mantinePaperProps: { withBorder: true, shadow: "sm" },
                  enableStickyHeader: true,
                  mantineTableContainerProps: { style: { maxHeight: '600px' } },

                  initialState: {
                    showColumnFilters: true,
                    density: "xs",
                    columnPinning: {
                      left: ["mrt-row-select", "no"],
                      right: ["mrt-row-actions"]
                    }
                  },

                  // --- Row Actions ---
                  enableRowActions: true,
                  positionActionsColumn: "last",
                  displayColumnDefOptions: {
                    'mrt-row-actions': {
                      size: 100,
                      header: 'Actions',
                    },
                  },
                  renderRowActions: ({ row }) => (
                    <Group gap="xs" wrap="nowrap">
                      <Tooltip label="Edit">
                        <ActionIcon variant="subtle" color="blue" onClick={() => {
                          setEditingRow(JSON.parse(JSON.stringify(row.original)));
                          openEdit();
                        }}>
                          <IconEdit size={18} />
                        </ActionIcon>
                      </Tooltip>
                    </Group>
                  ),
                });

                return (
                  <Container size="xl" py="xl">
                    <Title mb="lg"> Master Login Test Suite</Title>

                    <MantineReactTable table={table} />

                    {/* Modal */}
                    <Modal
                      opened={isEditOpened}
                      onClose={closeEdit}
                      title=" Edit Test Case Inputs"
                      size="lg"
                      centered
                    >
                      {editingRow && (
                        <Stack>
                          <Group>
                            <Text fw={700}>Row No: {editingRow.no}</Text>
                            <Badge>{editingRow.project}</Badge>
                          </Group>
                          <Divider />
                          {editingRow.cases?.map((c, index) => (
                            <Grid key={index} align="center">
                              <Grid.Col span={4}><Text size="sm" fw={500}>{c.label}</Text></Grid.Col>
                              <Grid.Col span={4}>
                                <TextInput
                                  placeholder="Username" value={c.username}
                                  onChange={(e) => {
                                    const newRow = { ...editingRow };
                                    newRow.cases[index].username = e.target.value;
                                    setEditingRow({ ...newRow });
                                  }}
                                />
                              </Grid.Col>
                              <Grid.Col span={4}>
                                <TextInput
                                  placeholder="Password" value={c.password}
                                  onChange={(e) => {
                                    const newRow = { ...editingRow };
                                    newRow.cases[index].password = e.target.value;
                                    setEditingRow({ ...newRow });
                                  }}
                                />
                              </Grid.Col>
                            </Grid>
                          ))}
                          <Group justify="end" mt="md">
                            <Button variant="default" onClick={closeEdit}>Cancel</Button>
                            <Button color="blue" onClick={() => {
                              setData(prev => prev.map(row => row.no === editingRow.no ? editingRow : row));
                              closeEdit();
                            }}>Save Changes</Button>
                          </Group>
                        </Stack>
                      )}
                    </Modal>
                  </Container>
                );
              }
                ? [
          ...categoryOptions,
          {value: 'CREATE_NEW_OPTION', label: `+ Create "${searchValue}"` }
          ]
          : categoryOptions;

          return (
          <Box mb="md">
            <Text size="sm" fw={500} mb={3}>
              Category <span style={{ color: 'red' }}>*</span>
            </Text>

            <Select
              placeholder="Search or Create Category"
              searchable
              nothingFoundMessage="No options"
              error={errors.categoryId?.message}
              style={{ flex: 1 }}


              data={selectData}


              searchValue={searchValue}
              onSearchChange={setSearchValue}


              value={field.value ? String(field.value) : null}

              onChange={(val) => {
                if (val === 'CREATE_NEW_OPTION') {

                  handleCreateCategory(searchValue);
                } else {

                  field.onChange(Number(val));
                }
              }}
            />

            {errors.categoryId?.message && (
              <Text c="red" size="xs" mt={5}>{errors.categoryId?.message}</Text>
            )}
          </Box>
          );
            }}
          />


          {/* description */}
          <Controller name="description" control={control} render={({ field }) => <Textarea label="Description" mb="md" autosize {...field} />} />
          <Controller name="price" control={control} render={({ field }) => <NumberInput label="Price" withAsterisk min={0} error={errors.price?.message} mb="md" {...field} />} />

          <Controller
            name="image"
            control={control}
            render={({ field: { value, onChange, ...rest } }) => (
              <FileInput
                label="Product Image"
                placeholder="Click to upload"
                mb="md"
                leftSection={<IconPhoto size={18} />}
                clearable
                accept="image/png,image/jpeg"
                value={value as File | null}
                onChange={onChange}
                error={errors.image?.message as string}
                {...rest}
              />
            )}
          />

          <Stack gap="xs">
            <Button fullWidth type="submit" loading={isSubmitting}>{editId ? "Save Edit" : "Create Product"}</Button>
            <Center><Button variant="subtle" onClick={() => { setOpened(false); reset(); }}>Cancel</Button></Center>
          </Stack>

        </form>
      </Modal>
    </Container >
  );
}

