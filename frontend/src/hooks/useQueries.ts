import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Message, NewMessage, SchoolClass, UserProfile, UserRole } from '../backend';
import { MessageType } from '../backend';
import { toast } from 'sonner';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useGetCallerUserRole() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<UserRole>({
    queryKey: ['currentUserRole'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      toast.success('Profile saved successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to save profile: ${error.message}`);
    },
  });
}

// Class Queries
export function useGetAllClasses() {
  const { actor, isFetching } = useActor();

  return useQuery<SchoolClass[]>({
    queryKey: ['classes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllClasses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddClass() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newClass: SchoolClass) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addClass(newClass);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      toast.success('Class added successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add class: ${error.message}`);
    },
  });
}

// Message Queries
export function useGetMessagesByClass(className: SchoolClass | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['messages', className],
    queryFn: async () => {
      if (!actor || !className) return [];
      return actor.getMessagesByClass(className);
    },
    enabled: !!actor && !isFetching && !!className,
  });
}

export function useGetAllMessages() {
  const { actor, isFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['allMessages'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMessages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetImportantMessagesByClass(className: SchoolClass | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['importantMessages', className],
    queryFn: async () => {
      if (!actor || !className) return [];
      return actor.getImportantMessagesByClass(className);
    },
    enabled: !!actor && !isFetching && !!className,
  });
}

export function useGetMessageCountByClass(className: SchoolClass) {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['messageCount', className],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getMessageCountByClass(className);
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePostMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newMessage: NewMessage) => {
      if (!actor) throw new Error('Actor not available');
      return actor.postMessage(newMessage);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
      queryClient.invalidateQueries({ queryKey: ['allMessages'] });
      queryClient.invalidateQueries({ queryKey: ['importantMessages'] });
      queryClient.invalidateQueries({ queryKey: ['messageCount'] });
      toast.success('Message posted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to post message: ${error.message}`);
    },
  });
}

export function useEditMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ messageId, updatedMsg }: { messageId: bigint; updatedMsg: NewMessage }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.editMessage(messageId, updatedMsg);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
      queryClient.invalidateQueries({ queryKey: ['allMessages'] });
      queryClient.invalidateQueries({ queryKey: ['importantMessages'] });
      toast.success('Message updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update message: ${error.message}`);
    },
  });
}

export function useDeleteMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (messageId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteMessage(messageId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
      queryClient.invalidateQueries({ queryKey: ['allMessages'] });
      queryClient.invalidateQueries({ queryKey: ['importantMessages'] });
      queryClient.invalidateQueries({ queryKey: ['messageCount'] });
      toast.success('Message deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete message: ${error.message}`);
    },
  });
}
