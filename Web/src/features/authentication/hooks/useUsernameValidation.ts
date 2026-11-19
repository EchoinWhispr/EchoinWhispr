'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useQuery } from 'convex/react';
import { api } from '@/lib/convex';

/**
 * Username validation status types
 */
export type UsernameValidationStatus =
  | 'idle'
  | 'validating'
  | 'available'
  | 'unavailable'
  | 'invalid';

/**
 * Interface representing the return type of the useUsernameValidation hook
 */
export interface UseUsernameValidationReturn {
  // Current validation state
  status: UsernameValidationStatus;
  errorMessage: string | null;
  isValid: boolean;
  isAvailable: boolean | null;

  // Actions
  validateUsername: (username: string) => void;
  clearValidation: () => void;

  // Debounced validation
  debouncedUsername: string;
  isDebouncing: boolean;
}

/**
 * Custom hook for validating usernames with real-time feedback
 * Provides debounced validation, availability checking, and comprehensive error handling
 *
 * @returns Object containing validation state, actions, and debounced username
 */
export function useUsernameValidation(): UseUsernameValidationReturn {
  // Local state for validation
  const [username, setUsername] = useState('');
  const [debouncedUsername, setDebouncedUsername] = useState('');

  // Convex query for checking username availability
  const checkUsernameAvailability = useQuery(
    api.users.getUserByUsername,
    debouncedUsername ? { username: debouncedUsername } : 'skip'
  );

  // Debounce username input (500ms delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedUsername(username);
    }, 500);

    return () => clearTimeout(timer);
  }, [username]);

  // Determine validation status based on current state
  const isDebouncing = useMemo(() => {
    return username !== '' && debouncedUsername === '';
  }, [username, debouncedUsername]);

  const status = useMemo<UsernameValidationStatus>(() => {
    if (!username) return 'idle';

    if (isDebouncing) return 'validating';

    if (checkUsernameAvailability === undefined) return 'validating';

    if (checkUsernameAvailability === null) return 'available';

    return 'unavailable';
  }, [username, isDebouncing, checkUsernameAvailability]);

  const derivedErrorMessage = useMemo<string | null>(() => {
    if (checkUsernameAvailability !== null && debouncedUsername) {
      return 'This username is already taken';
    }
    return null;
  }, [checkUsernameAvailability, debouncedUsername]);

  const isAvailable = useMemo(() => {
    if (status === 'available') return true;
    if (status === 'unavailable') return false;
    return null;
  }, [status]);

  /**
   * Validate a username with real-time feedback
   * Updates internal state and triggers validation checks
   *
   * @param inputUsername - The username to validate
   */
  const validateUsername = useCallback(
    (inputUsername: string) => {
      const trimmedUsername = inputUsername.trim().toLowerCase();
      setUsername(trimmedUsername);
    },
    []
  );

  /**
   * Clear all validation state
   * Useful for resetting the form or when modal is closed
   */
  const clearValidation = useCallback(() => {
    setUsername('');
    setDebouncedUsername('');
  }, []);

  return {
    // Current validation state
    status,
    errorMessage: derivedErrorMessage,
    isValid: status === 'available',
    isAvailable,

    // Actions
    validateUsername,
    clearValidation,

    // Debounced validation
    debouncedUsername,
    isDebouncing,
  };
}