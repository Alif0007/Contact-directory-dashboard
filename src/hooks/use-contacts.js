import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useContacts() {
    const queryClient = useQueryClient();

    // Fetch contacts
    const { data: contacts = [], isLoading, error } = useQuery({
        queryKey: ["contacts"],
        queryFn: async () => {
            const response = await api.get("/users");
            return response.data;
        },
    });

    // Create contact mutation
    const createMutation = useMutation({
        mutationFn: async (newContact) => {
            const response = await api.post("/users", newContact);
            return response.data;
        },
        onSuccess: (newData) => {
            queryClient.setQueryData(["contacts"], (old) => [
                ...old,
                newData,
            ]);
        },
    });

    // Update contact mutation
    const updateMutation = useMutation({
        mutationFn: async ({ id, updatedContact }) => {
            const response = await api.put(`/users/${id}`, updatedContact);
            return response.data;
        },
        onSuccess: (updatedData) => {
            queryClient.setQueryData(["contacts"], (old) =>
                old.map((contact) =>
                    contact.id === updatedData.id ? updatedData : contact
                )
            );
        },
    });

    // Delete contact mutation
    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            await api.delete(`/users/${id}`);
            return id;
        },
        onSuccess: (deletedId) => {
            queryClient.setQueryData(["contacts"], (old) =>
                old.filter((contact) => contact.id !== deletedId)
            );
        },
    });

    return {
        contacts,
        isLoading,
        error,
        createContact: createMutation.mutateAsync,
        updateContact: updateMutation.mutateAsync,
        deleteContact: deleteMutation.mutateAsync,
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
    };
}
