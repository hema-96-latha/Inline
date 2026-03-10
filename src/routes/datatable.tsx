// import { useState } from "react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { createFileRoute } from "@tanstack/react-router";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Pencil, Trash2, Check, X } from "lucide-react";
// //import { table } from "@/components/ui/table";

// export const Route = createFileRoute("/datatable")({
//   component: datatable
// })

// // ✅ Mee data type ikkade define cheyyandi
// type RowData = {
//   id: number;
//   name: string;
//   email: string;
//   role: string;
//   status: string;
// };

// // ✅ Sample data — mee API/json data tho replace cheyyandi
// const initialData: RowData[] = [
//   { id: 1, name: "Sowjanya", email: "sowjanya@example.com", role: "Admin", status: "Active" },
//   { id: 2, name: "Lakshmi", email: "lakshmi@example.com", role: "Editor", status: "Inactive" },
//   { id: 3, name: "Ravi", email: "ravi@example.com", role: "Viewer", status: "Active" },
// ];

// export default function datatable() {
//   const [data, setData] = useState<RowData[]>(initialData);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [editValues, setEditValues] = useState<Partial<RowData>>({});

//   // Edit button click chesthe — aa row editable avutundi
//   const handleEdit = (row: RowData) => {
//     setEditingId(row.id);
//     setEditValues({ ...row });
//   };

//   // Save chesthe — data update avutundi
//   const handleSave = () => {
//     setData((prev) =>
//       prev.map((row) =>
//         row.id === editingId ? { ...row, ...editValues } : row
//       )
//     );
//     setEditingId(null);
//     setEditValues({});
//   };

//   // Cancel chesthe — edit cancel avutundi
//   const handleCancel = () => {
//     setEditingId(null);
//     setEditValues({});
//   };

//   // Delete chesthe — row delete avutundi
//   const handleDelete = (id: number) => {
//     setData((prev) => prev.filter((row) => row.id !== id));
//   };

//   // Input change handle
//   const handleChange = (field: keyof RowData, value: string) => {
//     setEditValues((prev) => ({ ...prev, [field]: value }));
//   };

//   return (
//     <div className="rounded-md border p-4">
//       <h2 className="text-xl font-semibold mb-4">User Management</h2>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>Name</TableHead>
//             <TableHead>Email</TableHead>
//             <TableHead>Role</TableHead>
//             <TableHead>Status</TableHead>
//             <TableHead className="text-right">Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {data.map((row) => {
//             const isEditing = editingId === row.id;

//             return (
//               <TableRow key={row.id}>
//                 {/* Name */}
//                 <TableCell>
//                   {isEditing ? (
//                     <Input
//                       value={editValues.name ?? ""}
//                       onChange={(e) => handleChange("name", e.target.value)}
//                       className="h-8"
//                     />
//                   ) : (
//                     row.name
//                   )}
//                 </TableCell>

//                 {/* Email */}
//                 <TableCell>
//                   {isEditing ? (
//                     <Input
//                       value={editValues.email ?? ""}
//                       onChange={(e) => handleChange("email", e.target.value)}
//                       className="h-8"
//                     />
//                   ) : (
//                     row.email
//                   )}
//                 </TableCell>

//                 {/* Role */}
//                 <TableCell>
//                   {isEditing ? (
//                     <Input
//                       value={editValues.role ?? ""}
//                       onChange={(e) => handleChange("role", e.target.value)}
//                       className="h-8"
//                     />
//                   ) : (
//                     row.role
//                   )}
//                 </TableCell>

//                 {/* Status */}
//                 <TableCell>
//                   {isEditing ? (
//                     <Input
//                       value={editValues.status ?? ""}
//                       onChange={(e) => handleChange("status", e.target.value)}
//                       className="h-8"
//                     />
//                   ) : (
//                     <span
//                       className={`px-2 py-1 rounded-full text-xs font-medium ${
//                         row.status === "Active"
//                           ? "bg-green-100 text-green-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                     >
//                       {row.status}
//                     </span>
//                   )}
//                 </TableCell>

//                 {/* Actions */}
//                 <TableCell className="text-right space-x-2">
//                   {isEditing ? (
//                     <>
//                       {/* Save button */}
//                       <Button
//                         size="sm"
//                         variant="default"
//                         onClick={handleSave}
//                         className="h-8 px-2"
//                       >
//                         <Check className="w-4 h-4" />
//                       </Button>
//                       {/* Cancel button */}
//                       <Button
//                         size="sm"
//                         variant="ghost"
//                         onClick={handleCancel}
//                         className="h-8 px-2"
//                       >
//                         <X className="w-4 h-4" />
//                       </Button>
//                     </>
//                   ) : (
//                     <>
//                       {/* Edit button */}
//                       <Button
//                         size="sm"
//                         variant="outline"
//                         onClick={() => handleEdit(row)}
//                         className="h-8 px-2"
//                       >
//                         <Pencil className="w-4 h-4" />
//                       </Button>
//                       {/* Delete button */}
//                       <Button
//                         size="sm"
//                         variant="destructive"
//                         onClick={() => handleDelete(row.id)}
//                         className="h-8 px-2"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </Button>
//                     </>
//                   )}
//                 </TableCell>
//               </TableRow>
//             );
//           })}
//         </TableBody>
//       </Table>
//     </div>
//   );
// }


// import { createFileRoute } from "@tanstack/react-router";
// import { useState } from "react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Pencil, Trash2, Check, X } from "lucide-react";

// // ✅ TanStack Router - file based route
// // File name: src/routes/datatable.tsx  →  auto route: /datatable
// export const Route = createFileRoute("/datatable")({
//   component: DataTablePage,
// });

// type RowData = {
//   id: number;
//   name: string;
//   email: string;
//   role: string;
//   status: string;
// };

// const initialData: RowData[] = [
//   { id: 1, name: "Sowjanya", email: "sowjanya@example.com", role: "Admin", status: "Active" },
//   { id: 2, name: "Lakshmi", email: "lakshmi@example.com", role: "Editor", status: "Inactive" },
//   { id: 3, name: "Ravi", email: "ravi@example.com", role: "Viewer", status: "Active" },
// ];

// function DataTablePage() {
//   const [data, setData] = useState<RowData[]>(initialData);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [editValues, setEditValues] = useState<Partial<RowData>>({});

//   const handleEdit = (row: RowData) => {
//     setEditingId(row.id);
//     setEditValues({ ...row });
//   };

//   const handleSave = () => {
//     setData((prev) =>
//       prev.map((row) =>
//         row.id === editingId ? { ...row, ...editValues } : row
//       )
//     );
//     setEditingId(null);
//     setEditValues({});
//   };

//   const handleCancel = () => {
//     setEditingId(null);
//     setEditValues({});
//   };

//   const handleDelete = (id: number) => {
//     setData((prev) => prev.filter((row) => row.id !== id));
//   };

//   const handleChange = (field: keyof RowData, value: string) => {
//     setEditValues((prev) => ({ ...prev, [field]: value }));
//   };

//   return (
//     <div className="p-6 max-w-5xl mx-auto">
//       <h2 className="text-2xl font-semibold mb-6">User Management</h2>
//       <div className="rounded-md border">
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Name</TableHead>
//               <TableHead>Email</TableHead>
//               <TableHead>Role</TableHead>
//               <TableHead>Status</TableHead>
//               <TableHead className="text-right">Actions</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {data.map((row) => {
//               const isEditing = editingId === row.id;
//               return (
//                 <TableRow key={row.id}>
//                   <TableCell>
//                     {isEditing ? (
//                       <Input
//                         value={editValues.name ?? ""}
//                         onChange={(e) => handleChange("name", e.target.value)}
//                         className="h-8"
//                       />
//                     ) : (
//                       row.name
//                     )}
//                   </TableCell>

//                   <TableCell>
//                     {isEditing ? (
//                       <Input
//                         value={editValues.email ?? ""}
//                         onChange={(e) => handleChange("email", e.target.value)}
//                         className="h-8"
//                       />
//                     ) : (
//                       row.email
//                     )}
//                   </TableCell>

//                   <TableCell>
//                     {isEditing ? (
//                       <Input
//                         value={editValues.role ?? ""}
//                         onChange={(e) => handleChange("role", e.target.value)}
//                         className="h-8"
//                       />
//                     ) : (
//                       row.role
//                     )}
//                   </TableCell>

//                   <TableCell>
//                     {isEditing ? (
//                       <Input
//                         value={editValues.status ?? ""}
//                         onChange={(e) => handleChange("status", e.target.value)}
//                         className="h-8"
//                       />
//                     ) : (
//                       <span
//                         className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           row.status === "Active"
//                             ? "bg-green-100 text-green-700"
//                             : "bg-red-100 text-red-700"
//                         }`}
//                       >
//                         {row.status}
//                       </span>
//                     )}
//                   </TableCell>

//                   <TableCell className="text-right space-x-2">
//                     {isEditing ? (
//                       <>
//                         <Button size="sm" variant="default" onClick={handleSave} className="h-8 px-2">
//                           <Check className="w-4 h-4" />
//                         </Button>
//                         <Button size="sm" variant="ghost" onClick={handleCancel} className="h-8 px-2">
//                           <X className="w-4 h-4" />
//                         </Button>
//                       </>
//                     ) : (
//                       <>
//                         <Button size="sm" variant="outline" onClick={() => handleEdit(row)} className="h-8 px-2">
//                           <Pencil className="w-4 h-4" />
//                         </Button>
//                         <Button size="sm" variant="destructive" onClick={() => handleDelete(row.id)} className="h-8 px-2">
//                           <Trash2 className="w-4 h-4" />
//                         </Button>
//                       </>
//                     )}
//                   </TableCell>
//                 </TableRow>
//               );
//             })}
//           </TableBody>
//         </Table>
//       </div>
//     </div>
//   );
// }

// import { createFileRoute } from "@tanstack/react-router"
// import { Button } from "@/components/ui/button"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table"
// import { MoreHorizontalIcon } from "lucide-react"

// export const Route = createFileRoute("/datatable")({
//   component: TableActions,
// })

//  function TableActions() {
//   return (
//     <Table>
//       <TableHeader>
//         <TableRow>
//           <TableHead>Product</TableHead>
//           <TableHead>Price</TableHead>
//           <TableHead className="text-right">Actions</TableHead>
//         </TableRow>
//       </TableHeader>
//       <TableBody>
//         <TableRow>
//           <TableCell className="font-medium">Wireless Mouse</TableCell>
//           <TableCell>$29.99</TableCell>
//           <TableCell className="text-right">
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="ghost" size="icon" className="size-8">
//                   <MoreHorizontalIcon />
//                   <span className="sr-only">Open menu</span>
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end">
//                 <DropdownMenuItem>Edit</DropdownMenuItem>
//                 <DropdownMenuItem>Duplicate</DropdownMenuItem>
//                 <DropdownMenuSeparator />
//                 <DropdownMenuItem variant="destructive">
//                   Delete
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           </TableCell>
//         </TableRow>
//         <TableRow>
//           <TableCell className="font-medium">Mechanical Keyboard</TableCell>
//           <TableCell>$129.99</TableCell>
//           <TableCell className="text-right">
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="ghost" size="icon" className="size-8">
//                   <MoreHorizontalIcon />
//                   <span className="sr-only">Open menu</span>
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end">
//                 <DropdownMenuItem>Edit</DropdownMenuItem>
//                 <DropdownMenuItem>Duplicate</DropdownMenuItem>
//                 <DropdownMenuSeparator />
//                 <DropdownMenuItem variant="destructive">
//                   Delete
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           </TableCell>
//         </TableRow>
//         <TableRow>
//           <TableCell className="font-medium">USB-C Hub</TableCell>
//           <TableCell>$49.99</TableCell>
//           <TableCell className="text-right">
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="ghost" size="icon" className="size-8">
//                   <MoreHorizontalIcon />
//                   <span className="sr-only">Open menu</span>
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end">
//                 <DropdownMenuItem>Edit</DropdownMenuItem>
//                 <DropdownMenuItem>Duplicate</DropdownMenuItem>
//                 <DropdownMenuSeparator />
//                 <DropdownMenuItem variant="destructive">
//                   Delete
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           </TableCell>
//         </TableRow>
//       </TableBody>
//     </Table>
//   )
// }


import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2, Check, X } from "lucide-react";

// ✅ TanStack Router - file based route
// File name: src/routes/datatable.tsx  →  auto route: /datatable
export const Route = createFileRoute("/datatable")({
  component: DataTablePage,
});

type RowData = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
};

const initialData: RowData[] = [
  { id: 1, name: "Sowjanya", email: "sowjanya@example.com", role: "Admin", status: "Active" },
  { id: 2, name: "Lakshmi", email: "lakshmi@example.com", role: "Editor", status: "Inactive" },
  { id: 3, name: "Ameer", email: "ameer@example.com", role: "Viewer", status: "Active" },
];

function DataTablePage() {
  const [data, setData] = useState<RowData[]>(initialData);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<Partial<RowData>>({});
  const [isAdding, setIsAdding ] = useState(false);
  // const [error,setError]= useState("")
const [error, setError] = useState<Partial<Record<keyof RowData, string>>>({})

  const handleAddRow = () => {
    setIsAdding(true);
    setEditValues({
      id:Date.now(),
      name:"",
      email:"",
      role:"",
      status:"",
    });
  };

  const handleEdit = (row: RowData) => {
    setEditingId(row.id);
    setEditValues({ ...row });
  };

  
  const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validateForm = () => {
  const newErrors: Partial<Record<keyof RowData, string>> = {};

  if (!editValues.name?.trim()) {
    newErrors.name = "Name is required";
  }

  if (!editValues.email?.trim()) {
    newErrors.email = "Email is required";
  } else if (!isValidEmail(editValues.email)) {
    newErrors.email = "Invalid email format";
  }

  if (!editValues.role?.trim()) {
    newErrors.role = "Role is required";
  }

  if (!editValues.status?.trim()) {
    newErrors.status = "Status is required";
  }

  setError(newErrors);

  return Object.keys(newErrors).length === 0;
};


//   const handleSave = () => {
//   if (isAdding) {
//     setData((prev) => [...prev, editValues as RowData]);
//     setIsAdding(false);
//   } else {
//     setData((prev) =>
//       prev.map((row) =>
//         row.id === editingId ? { ...row, ...editValues } : row
//       )
//     );
//   }

//   setEditingId(null);
//   setEditValues({});
// };

const handleSave = () => {

  if (!validateForm()) return;

  if (isAdding) {
    setData((prev) => [...prev, editValues as RowData]);
    setIsAdding(false);
  } else {
    setData((prev) =>
      prev.map((row) =>
        row.id === editingId ? { ...row, ...editValues } : row
      )
    );
  }

  setEditingId(null);
  setEditValues({});
  setError({});
};

  const handleCancel = () => {
    setEditingId(null);
    setEditValues({});
    setError({});
  };

  const handleDelete = (id: number) => {
    setData((prev) => prev.filter((row) => row.id !== id));
  };

  // const handleChange = (field: keyof RowData, value: string) => {
  //   setEditValues((prev) => ({ ...prev, [field]: value }));
  // };

const handleChange = (field: keyof RowData, value: string) => {
  setEditValues((prev) => ({ ...prev, [field]: value }));

  setError((prev) => ({
    ...prev,
    [field]: "",
  }));
};

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">User Management</h2>
      <Button onClick={handleAddRow}>
        AddRow
        </Button>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isAdding && (
  <TableRow>
    <TableCell>
      <Input
      type='text'
        value={editValues.name ?? ""}
        onChange={(e) => handleChange("name", e.target.value)}
        className="h-8"
      />
      {error.name && (
    <p className="text-red-500 text-xs">{error.name}</p>
  )}
    </TableCell>

    <TableCell>
      <Input
      type='email'
        value={editValues.email ?? ""}
        onChange={(e) => handleChange("email", e.target.value)}

         className="h-8"

       // {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      />
      {error.email && (
    <p className="text-red-500 text-xs">{error.email}</p>
  )}
    </TableCell>

    <TableCell>
      <Input
        value={editValues.role ?? ""}
        onChange={(e) => handleChange("role", e.target.value)}
        className="h-8"
      />
       {error.role && (
    <p className="text-red-500 text-xs">{error.role}</p>
  )}
    </TableCell>

    <TableCell>
      <Input
        value={editValues.status ?? ""}
        onChange={(e) => handleChange("status", e.target.value)}
        className="h-8"
      />
      {error.status && (
    <p className="text-red-500 text-xs">{error.status}</p>
  )}
    </TableCell>

    <TableCell className="text-right space-x-2">
      <Button size="sm" onClick={handleSave} className="h-8 px-2">
        <Check className="w-4 h-4" />
      </Button>
      <Button size="sm" variant="ghost" onClick={handleCancel} className="h-8 px-2">
        <X className="w-4 h-4" />
      </Button>
    </TableCell>
  </TableRow>
)}

            {data.map((row) => {
              const isEditing = editingId === row.id;
              return (
                <TableRow key={row.id}>
                  <TableCell>
                    {isEditing ? (
                      <Input
                      type='text'
                        value={editValues.name ?? ""}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className="h-8"
                      />
                    ) : (
                      row.name
                    )}
                  </TableCell>

                  <TableCell>
                    {isEditing ? (
                      <Input
                      type='email'
                        value={editValues.email ?? ""}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="h-8"
                      />
                    ) : (
                      row.email
                    )}
                  </TableCell>

                  <TableCell>
                    {isEditing ? (
                      <Input
                        value={editValues.role ?? ""}
                        onChange={(e) => handleChange("role", e.target.value)}
                        className="h-8"
                      />
                    ) : (
                      row.role
                    )}
                  </TableCell>

                  <TableCell>
                    {isEditing ? (
                      <Input
                        value={editValues.status ?? ""}
                        onChange={(e) => handleChange("status", e.target.value)}
                        className="h-8"
                      />
                    ) : (
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          row.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {row.status}
                      </span>
                    )}
                  </TableCell>

                  <TableCell className="text-right space-x-2">
                    {isEditing ? (
                      <>
                        <Button size="sm" variant="default" onClick={handleSave} className="h-8 px-2">
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={handleCancel} className="h-8 px-2">
                          <X className="w-4 h-4" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button size="sm" variant="outline" onClick={() => handleEdit(row)} className="h-8 px-2">
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDelete(row.id)} className="h-8 px-2">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                  </TableCell>

                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

