import type { OrderStatus, Trade } from "@/types";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card, CardHeader } from "@/components/common/Card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableHeadRow,
  TableRow,
} from "@/components/common/Table";
import { formatCurrency } from "@/utils";

type RecentOrdersProps = {
  trades: Trade[];
};

function getStatusVariant(status: OrderStatus) {
  switch (status) {
    case "Filled":
      return "filled" as const;
    case "Partial":
      return "partial" as const;
    default:
      return "pending" as const;
  }
}

export function RecentOrders({ trades }: RecentOrdersProps) {
  return (
    <Card as="section">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white">Recent Trades</h2>
            <p className="text-[11px] text-zinc-500">Today&apos;s executed orders</p>
          </div>
          <Button variant="link">View all</Button>
        </div>
      </CardHeader>

      <Table>
        <TableHeader>
          <TableHeadRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Symbol</TableHead>
            <TableHead>Type</TableHead>
            <TableHead align="right">Qty</TableHead>
            <TableHead align="right">Price</TableHead>
            <TableHead align="right">Total</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Status</TableHead>
          </TableHeadRow>
        </TableHeader>
        <TableBody>
          {trades.map((trade, index) => (
            <TableRow key={trade.id} isLast={index === trades.length - 1}>
              <TableCell className="font-mono text-xs text-zinc-500">
                {trade.id}
              </TableCell>
              <TableCell className="font-medium text-zinc-200">
                {trade.symbol}
              </TableCell>
              <TableCell>
                <Badge variant={trade.type === "BUY" ? "buy" : "sell"}>
                  {trade.type}
                </Badge>
              </TableCell>
              <TableCell align="right" className="font-mono text-zinc-400">
                {trade.quantity}
              </TableCell>
              <TableCell align="right" className="font-mono text-zinc-300">
                ₹{formatCurrency(trade.price)}
              </TableCell>
              <TableCell align="right" className="font-mono text-zinc-200">
                ₹{formatCurrency(trade.total)}
              </TableCell>
              <TableCell className="text-zinc-500">{trade.time}</TableCell>
              <TableCell>
                <Badge variant={getStatusVariant(trade.status)} rounded="full" size="xs">
                  {trade.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
