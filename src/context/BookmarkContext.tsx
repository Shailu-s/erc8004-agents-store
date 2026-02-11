'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useWallet } from '@/context/WalletContext';
import {
  getBookmarks,
  addBookmark as storageAdd,
  removeBookmark as storageRemove,
  isBookmarked as storageIsBookmarked,
  getTriedAgents,
  markAgentTried as storageMark,
} from '@/lib/storage';

interface BookmarkContextType {
  bookmarks: string[];
  triedAgents: string[];
  isBookmarked: (agentId: string) => boolean;
  toggleBookmark: (agentId: string) => void;
  isTried: (agentId: string) => boolean;
  markTried: (agentId: string) => void;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export function BookmarkProvider({ children }: { children: React.ReactNode }) {
  const { isConnected, address } = useWallet();
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [triedAgents, setTriedAgents] = useState<string[]>([]);

  // Load bookmarks and tried agents when wallet connects
  useEffect(() => {
    if (isConnected && address) {
      setBookmarks(getBookmarks(address));
      setTriedAgents(getTriedAgents(address));
    } else {
      setBookmarks([]);
      setTriedAgents([]);
    }
  }, [isConnected, address]);

  const isBookmarkedFn = useCallback(
    (agentId: string) => {
      if (!address) return false;
      return bookmarks.includes(agentId);
    },
    [address, bookmarks]
  );

  const toggleBookmark = useCallback(
    (agentId: string) => {
      if (!address) return;
      if (storageIsBookmarked(address, agentId)) {
        const updated = storageRemove(address, agentId);
        setBookmarks(updated);
      } else {
        const updated = storageAdd(address, agentId);
        setBookmarks(updated);
      }
    },
    [address]
  );

  const isTriedFn = useCallback(
    (agentId: string) => triedAgents.includes(agentId),
    [triedAgents]
  );

  const markTried = useCallback(
    (agentId: string) => {
      if (!address) return;
      storageMark(address, agentId);
      setTriedAgents((prev) => (prev.includes(agentId) ? prev : [...prev, agentId]));
    },
    [address]
  );

  return (
    <BookmarkContext.Provider
      value={{
        bookmarks,
        triedAgents,
        isBookmarked: isBookmarkedFn,
        toggleBookmark,
        isTried: isTriedFn,
        markTried,
      }}
    >
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
}
