// components/table.tsx
import React from "react"

interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  wrapperClassName?: string
}

export const Table: React.FC<TableProps> = ({ 
  className = "", 
  wrapperClassName = "", 
  children, 
  ...props 
}) => (
  <div className={`relative w-full overflow-auto ${wrapperClassName}`}>
    <table className={`w-full caption-bottom text-sm ${className}`} {...props}>
      {children}
    </table>
  </div>
)

export const TableHeader: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ 
  className = "", 
  children, 
  ...props 
}) => (
  <thead className={`[&_tr]:border-b ${className}`} {...props}>
    {children}
  </thead>
)

export const TableBody: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ 
  className = "", 
  children, 
  ...props 
}) => (
  <tbody className={`[&_tr:last-child]:border-0 ${className}`} {...props}>
    {children}
  </tbody>
)

export const TableFooter: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ 
  className = "", 
  children, 
  ...props 
}) => (
  <tfoot className={`bg-primary font-medium text-primary-foreground ${className}`} {...props}>
    {children}
  </tfoot>
)

export const TableRow: React.FC<React.HTMLAttributes<HTMLTableRowElement>> = ({ 
  className = "", 
  children, 
  ...props 
}) => (
  <tr 
    className={`border-b transition-colors hover:bg-gray-50 ${className}`} 
    {...props}
  >
    {children}
  </tr>
)

export const TableHead: React.FC<React.ThHTMLAttributes<HTMLTableCellElement>> = ({ 
  className = "", 
  children, 
  ...props 
}) => (
  <th 
    className={`h-12 px-4 text-left align-middle font-medium ${className}`} 
    {...props}
  >
    {children}
  </th>
)

export const TableCell: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({ 
  className = "", 
  children, 
  ...props 
}) => (
  <td 
    className={`p-4 align-middle ${className}`} 
    {...props}
  >
    {children}
  </td>
)

export const TableCaption: React.FC<React.HTMLAttributes<HTMLTableCaptionElement>> = ({ 
  className = "", 
  children, 
  ...props 
}) => (
  <caption 
    className={`mt-4 text-sm text-gray-500 ${className}`} 
    {...props}
  >
    {children}
  </caption>
)