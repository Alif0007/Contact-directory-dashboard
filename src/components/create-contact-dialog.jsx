"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useContacts } from "@/hooks/use-contacts";
import { toast } from "sonner";

export default function CreateContactDialog() {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        website: "",

    });
    const { createContact, isCreating } = useContacts();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createContact(formData);
            toast.success("Contact created successfully!");
            setOpen(false);
            setFormData({ name: "", email: "", phone: "" });
        } catch (error) {
            toast.error("Failed to create contact");
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <div className="flex justify-center mb-6">
                <DialogTrigger asChild>
                    <Button
                        variant="default"
                        className="bg-green-600 text-white hover:bg-green-700 font-medium px-6 py-2"
                    >
                        Create Contact
                    </Button>
                </DialogTrigger>
            </div>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="text-black text-2xl">Create New Contact</DialogTitle>
                    <DialogDescription>
                        Add a new contact to your directory. Fill in the details below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <label htmlFor="name" className="text-sm font-medium text-black">
                                Name
                            </label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({ ...formData, name: e.target.value })
                                }
                                placeholder="John Doe"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="email" className="text-sm font-medium text-black">
                                Email
                            </label>
                            <Input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({ ...formData, email: e.target.value })
                                }
                                placeholder="john@example.com"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="phone" className="text-sm font-medium text-black">
                                Phone
                            </label>
                            <Input
                                id="phone"
                                value={formData.phone}
                                onChange={(e) =>
                                    setFormData({ ...formData, phone: e.target.value })
                                }
                                placeholder="+1234567890"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="website" className="text-sm font-medium text-black">
                                Website
                            </label>
                            <Input
                                id="website"
                                value={formData.website}
                                onChange={(e) =>
                                    setFormData({ ...formData, website: e.target.value })
                                }
                                placeholder="https://www.example.com"
                                required
                            />
                        </div>

                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isCreating}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            {isCreating ? "Creating..." : "Create Contact"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
