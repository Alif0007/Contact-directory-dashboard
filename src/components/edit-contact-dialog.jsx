"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { useContacts } from "@/hooks/use-contacts";
import { toast } from "sonner";

export default function EditContactDialog({ contact, open, onOpenChange }) {
    const { updateContact, isUpdating } = useContacts();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        try {
            await updateContact({
                id: contact?.id,
                updatedContact: {
                    name: formData.get("name"),
                    email: formData.get("email"),
                    phone: formData.get("phone"),
                    website: formData.get("website"),
                }
            });
            toast.success(`Contact "${formData.get("name")}" updated successfully!`);
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update contact");
        }
    };

    // Don't render if no contact or dialog is closed
    if (!contact || !open) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Contact</DialogTitle>
                    <DialogDescription>
                        Update the contact information below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} key={contact.id}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <label htmlFor="edit-name" className="text-sm font-medium text-black">
                                Name
                            </label>
                            <Input
                                id="edit-name"
                                name="name"
                                defaultValue={contact?.name || ""}
                                placeholder="John Doe"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="edit-email" className="text-sm font-medium text-black">
                                Email
                            </label>
                            <Input
                                id="edit-email"
                                name="email"
                                type="email"
                                defaultValue={contact?.email || ""}
                                placeholder="john@example.com"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="edit-phone" className="text-sm font-medium text-black">
                                Phone
                            </label>
                            <Input
                                id="edit-phone"
                                name="phone"
                                type=""
                                defaultValue={contact?.phone || ""}
                                placeholder="+1234567890"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="edit-website" className="text-sm font-medium text-black">
                                Website
                            </label>
                            <Input
                                id="edit-website"
                                name="website"
                                defaultValue={contact?.website || ""}
                                placeholder="https://www.example.com"
                                required
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isUpdating}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            {isUpdating ? "Updating..." : "Update Contact"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}