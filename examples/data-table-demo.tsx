"use client"

import type { ColumnDef } from "@tanstack/react-table"

import { Badge } from "@/components/ui/badge"
import { DataTable, DataTableColumnHeader } from "@/components/ui/data-table"

type Invoice = { invoice: string; customer: string; status: "Paid" | "Pending" | "Overdue"; amount: number }

const data: Invoice[] = [
  { invoice: "INV-1042", customer: "Asha Rao", status: "Paid", amount: 12500 },
  { invoice: "INV-1043", customer: "Kabir Shah", status: "Pending", amount: 4800 },
  { invoice: "INV-1044", customer: "Meera Iyer", status: "Paid", amount: 23900 },
  { invoice: "INV-1045", customer: "Dev Patel", status: "Overdue", amount: 7200 },
  { invoice: "INV-1046", customer: "Zara Khan", status: "Paid", amount: 1500 },
  { invoice: "INV-1047", customer: "Rohan Mehta", status: "Pending", amount: 9900 },
  { invoice: "INV-1048", customer: "Isha Nair", status: "Paid", amount: 31000 },
]

const tone = { Paid: "secondary", Pending: "outline", Overdue: "destructive" } as const

const columns: ColumnDef<Invoice>[] = [
  {
    accessorKey: "invoice",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Invoice" />,
    cell: ({ getValue }) => <span className="font-mono text-xs">{getValue<string>()}</span>,
  },
  { accessorKey: "customer", header: ({ column }) => <DataTableColumnHeader column={column} title="Customer" /> },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: false,
    cell: ({ getValue }) => {
      const s = getValue<Invoice["status"]>()
      return <Badge variant={tone[s]}>{s}</Badge>
    },
  },
  {
    accessorKey: "amount",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Amount" />,
    cell: ({ getValue }) => <span className="font-mono font-bold">₹{getValue<number>().toLocaleString("en-IN")}</span>,
  },
]

export default function DataTableDemo() {
  return <DataTable columns={columns} data={data} filterColumn="customer" filterPlaceholder="Filter customers…" />
}
