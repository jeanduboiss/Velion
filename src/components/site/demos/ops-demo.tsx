"use client"

import { useState } from "react"
import { ArrowRight, Search } from "lucide-react"
import type { SiteCopy } from "@/lib/site/content"
import { cn } from "@/lib/utils"
import { Choice, inputClass } from "./ui"

type Copy = SiteCopy["demoUi"]["ops"]

interface Order {
    id: string
    customer: string
    total: number
    state: number
}

const LAST = 3
const DOTS = ["bg-spark", "bg-amber-500", "bg-sky-500", "bg-emerald-500"]

export default function OpsDemo({ copy }: { copy: Copy }) {
    const [orders, setOrders] = useState<Order[]>(() =>
        copy.rows.map(([id, customer, total, state]) => ({ id: String(id), customer: String(customer), total: Number(total), state: Number(state) }))
    )
    const [filter, setFilter] = useState<number | null>(null)
    const [query, setQuery] = useState("")

    const needle = query.trim().toLowerCase()
    const visible = orders.filter(
        (order) => (filter === null || order.state === filter) && `${order.id} ${order.customer}`.toLowerCase().includes(needle)
    )
    const open = orders.filter((order) => order.state < LAST)
    const pending = open.reduce((sum, order) => sum + order.total, 0)

    const advance = (id: string) =>
        setOrders((list) => list.map((order) => (order.id === id && order.state < LAST ? { ...order, state: order.state + 1 } : order)))

    return (
        <div className="flex min-h-[34rem] flex-col gap-6 p-5 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-16">
                <dl aria-live="polite" className="flex gap-10">
                    <div><dt className="text-soft">{copy.open}</dt><dd className="font-title text-5xl font-medium leading-none tracking-[-0.05em] tabular-nums">{open.length}</dd></div>
                    <div><dt className="text-soft">{copy.value}</dt><dd className="font-title text-5xl font-medium leading-none tracking-[-0.05em] tabular-nums">{copy.currency} {pending}</dd></div>
                </dl>
                <label className="relative block lg:max-w-md lg:justify-self-end lg:w-full">
                    <span className="block pb-2 text-sm font-bold">{copy.search}</span>
                    <Search size={18} aria-hidden="true" className="pointer-events-none absolute bottom-[15px] left-4 text-soft" />
                    <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" className={cn(inputClass, "pl-11")} />
                </label>
            </div>
            <div className="no-bar -mx-5 flex gap-2 overflow-x-auto px-5 lg:hidden">
                <Choice className="flex-none" selected={filter === null} onClick={() => setFilter(null)}>{copy.all}</Choice>
                {copy.states.map((state, index) => (
                    <Choice className="flex-none" key={state} selected={filter === index} onClick={() => setFilter(index)}>{state}</Choice>
                ))}
            </div>
            {visible.length === 0 ? (
                <div role="status" className="flex flex-1 flex-col items-center justify-center gap-4 rounded-xl bg-paper p-6 text-center">
                    <p className="text-lg">{copy.empty}</p>
                    <button type="button" className="btn btn-line" onClick={() => { setQuery(""); setFilter(null) }}>{copy.clear}</button>
                </div>
            ) : (
                <div className="grid flex-1 gap-4 lg:grid-cols-4">
                    {copy.states.map((state, index) => {
                        const column = visible.filter((order) => order.state === index)
                        return (
                            <section key={state} aria-label={state} className={cn("rounded-xl bg-paper p-3", column.length === 0 && "max-lg:hidden")}>
                                <h2 className="flex items-center gap-2.5 px-1 pb-3 pt-1 font-bold"><span aria-hidden="true" className={cn("h-3 w-3 rounded-full", DOTS[index])} />{state}<span className="ml-auto tabular-nums text-soft">{column.length}</span></h2>
                                <ul className="grid gap-2.5">
                                    {column.map((order) => (
                                        <li key={order.id} className="pop rounded-lg bg-raised p-4">
                                            <p className="flex justify-between gap-3 text-sm tabular-nums text-soft"><span>{order.id}</span><span>{order.state === LAST && copy.done}</span></p>
                                            <p className="truncate pt-1 text-lg font-bold">{order.customer}</p>
                                            <div className="flex items-center justify-between gap-3 pt-2">
                                                <p className="text-lg tabular-nums">{copy.currency} {order.total}</p>
                                                {order.state < LAST && (
                                                    <button type="button" aria-label={`${copy.advance}: ${order.id} ${order.customer}`} onClick={() => advance(order.id)} className="btn btn-action min-h-11 px-4 py-1.5 text-sm">
                                                        {copy.advance}<ArrowRight size={14} aria-hidden="true" />
                                                    </button>
                                                )}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
