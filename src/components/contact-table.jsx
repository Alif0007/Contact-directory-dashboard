"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { useContacts } from "@/hooks/use-contacts";
import CreateContactDialog from "./create-contact-dialog";
import EditContactDialog from "./edit-contact-dialog";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactTable() {
    const { contacts, isLoading, error, deleteContact } = useContacts();
    const [editingContact, setEditingContact] = useState(null);
    const [deletingContact, setDeletingContact] = useState(null);

    const handleDelete = async () => {
        if (!deletingContact) return;

        try {
            await deleteContact(deletingContact.id);
            toast.success(`Contact "${deletingContact.name}" deleted successfully!`);
            setDeletingContact(null);
        } catch (error) {
            toast.error("Failed to delete contact");
        }
    };

    if (error) {
        return (
            <div className="text-center py-8 text-red-500">
                Failed to load contacts
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <CreateContactDialog />

            <EditContactDialog
                key={editingContact?.id || 'new'}
                contact={editingContact}
                open={!!editingContact}
                onOpenChange={(open) => {
                    if (!open) setEditingContact(null);
                }}
            />

            {/* Delete Confirmation Dialog */}
            <Dialog open={!!deletingContact} onOpenChange={(open) => !open && setDeletingContact(null)}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Delete Contact</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete &quot;{deletingContact?.name}&quot;? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2 sm:justify-end">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setDeletingContact(null)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            variant="destructive"
                            onClick={handleDelete}
                        >
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <div className="rounded-md border bg-card text-black max-w-7xl mx-auto p-4">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead className="hidden md:table-cell">Email</TableHead>
                            <TableHead className="">Phone</TableHead>
                            <TableHead className="hidden lg:table-cell">Website</TableHead>
                            <TableHead className="text-center">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            // Loading skeletons
                            <>
                                {[...Array(5)].map((_, i) => (
                                    <TableRow key={i}>
                                        <TableCell>
                                            <Skeleton className="h-4 w-[150px]" />
                                        </TableCell>
                                        <TableCell>
                                            <Skeleton className="h-4 w-[200px]" />
                                        </TableCell>
                                        <TableCell>
                                            <Skeleton className="h-4 w-[120px]" />
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Skeleton className="h-8 w-[60px] ml-auto" />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </>
                        ) : contacts.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center py-8">
                                    No contacts found
                                </TableCell>
                            </TableRow>
                        ) : (
                            contacts.map((contact) => (
                                <TableRow key={contact.id}>
                                    <TableCell className="font-medium">{contact.name}</TableCell>
                                    <TableCell className="hidden md:table-cell">{contact.email}</TableCell>
                                    <TableCell className="">{contact.phone}</TableCell>
                                    <TableCell className="hidden lg:table-cell">{contact.website} </TableCell>

                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setEditingContact(contact)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => setDeletingContact(contact)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
