import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Poem, Vlog } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllVlogs() {
  const { actor, isFetching } = useActor();
  return useQuery<Vlog[]>({
    queryKey: ["vlogs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllVlogs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllPoems() {
  const { actor, isFetching } = useActor();
  return useQuery<Poem[]>({
    queryKey: ["poems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPoems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateVlog() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      title: string;
      youtubeUrl: string;
      description: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const id = BigInt(Date.now());
      const createdAt = BigInt(Date.now());
      return actor.createVlog(
        id,
        data.title,
        data.youtubeUrl,
        data.description,
        createdAt,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["vlogs"] }),
  });
}

export function useUpdateVlog() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      title: string;
      youtubeUrl: string;
      description: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateVlog(
        data.id,
        data.title,
        data.youtubeUrl,
        data.description,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["vlogs"] }),
  });
}

export function useDeleteVlog() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteVlog(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["vlogs"] }),
  });
}

export function useCreatePoem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      title: string;
      content: string;
      category: string | null;
    }) => {
      if (!actor) throw new Error("Not connected");
      const id = BigInt(Date.now());
      const createdAt = BigInt(Date.now());
      return actor.createPoem(
        id,
        data.title,
        data.content,
        data.category,
        createdAt,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["poems"] }),
  });
}

export function useUpdatePoem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      title: string;
      content: string;
      category: string | null;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updatePoem(data.id, data.title, data.content, data.category);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["poems"] }),
  });
}

export function useDeletePoem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deletePoem(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["poems"] }),
  });
}
