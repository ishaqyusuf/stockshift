import {
  getQueuedSyncInputs,
  getSyncableQueueItems,
  useSalesWorkflowStore,
  type SyncStatus,
} from "@/lib/sales-workflow-store";
import { useTRPC } from "@/trpc/client";
import { useMutation } from "@tanstack/react-query";
import { useCallback } from "react";

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "Sync failed";
}

function getFailureStatus(
  error: unknown,
): Extract<SyncStatus, "conflict" | "failed"> {
  return getErrorMessage(error).toLowerCase().includes("conflict")
    ? "conflict"
    : "failed";
}

export function useSyncWorkflowQueue() {
  const trpc = useTRPC();
  const syncQueue = useSalesWorkflowStore((state) => state.syncQueue);
  const markSyncFailed = useSalesWorkflowStore((state) => state.markSyncFailed);
  const markSyncing = useSalesWorkflowStore((state) => state.markSyncing);
  const markSynced = useSalesWorkflowStore((state) => state.markSynced);
  const queueMutation = useMutation(trpc.sync.queue.mutationOptions());
  const updateStatusMutation = useMutation(
    trpc.sync.updateStatus.mutationOptions(),
  );

  const syncQueuedRecords = useCallback(async () => {
    const queueItems = getSyncableQueueItems(syncQueue);
    const inputs = getQueuedSyncInputs(syncQueue);
    if (queueItems.length === 0) {
      return { attempted: 0, failed: 0, synced: 0 };
    }

    markSyncing(queueItems.map((item) => item.id));

    const syncedIds: string[] = [];
    const failures: Array<{
      errorMessage?: string;
      id: string;
      status?: Extract<SyncStatus, "conflict" | "failed">;
    }> = [];

    for (const [index, input] of inputs.entries()) {
      const queueItem = queueItems[index];
      if (!queueItem) continue;

      try {
        await queueMutation.mutateAsync(input);
        await updateStatusMutation.mutateAsync({
          idempotencyKey: input.idempotencyKey,
          status: "synced",
        });
        syncedIds.push(queueItem.id);
      } catch (error) {
        failures.push({
          errorMessage: getErrorMessage(error),
          id: queueItem.id,
          status: getFailureStatus(error),
        });
      }
    }

    if (syncedIds.length > 0) markSynced(syncedIds);
    if (failures.length > 0) markSyncFailed(failures);

    return {
      attempted: queueItems.length,
      failed: failures.length,
      synced: syncedIds.length,
    };
  }, [
    markSyncFailed,
    markSyncing,
    markSynced,
    queueMutation,
    syncQueue,
    updateStatusMutation,
  ]);

  return {
    isSyncing: queueMutation.isPending || updateStatusMutation.isPending,
    syncQueuedRecords,
  };
}
