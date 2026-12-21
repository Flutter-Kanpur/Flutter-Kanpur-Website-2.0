"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase/client";

const PAGE_SIZE = 15;
const USER_SELECT =
  "uid, display_name, full_name, username, photo_url, roles, created_at";

function getTrimmedName(user) {
  return (
    user?.display_name?.trim() ||
    user?.full_name?.trim() ||
    user?.username?.trim() ||
    ""
  );
}

/**
 * Fetches core team members and paginated community members from Supabase.
 * Read-only queries only.
 */
export function useCommunityMembers() {
  const [team, setTeam] = useState([]);
  const [others, setOthers] = useState([]);
  const [loading, setLoading] = useState(supabase !== null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(
    supabase === null
      ? new Error("Supabase client is not initialised (missing env vars).")
      : null
  );
  const [hasMore, setHasMore] = useState(false);

  const mountedRef = useRef(true);
  const requestIdRef = useRef(0);
  const coreUidsRef = useRef([]);
  const nextOffsetRef = useRef(0);
  const loadingMoreRef = useRef(false);
  const [fetchCount, setFetchCount] = useState(0);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const fetchOthersPage = useCallback(async (from, coreUids) => {
    let query = supabase
      .from("users")
      .select(USER_SELECT)
      .or(
        "display_name.not.is.null,full_name.not.is.null,username.not.is.null"
      )
      .order("created_at", { ascending: true })
      .range(from, from + PAGE_SIZE - 1);

    if (coreUids.length > 0) {
      query = query.not("uid", "in", `(${coreUids.join(",")})`);
    }

    const { data, error: othersError } = await query;
    if (othersError) {
      throw othersError;
    }

    const rows = data || [];
    const mapped = [];

    for (const user of rows) {
      const name = getTrimmedName(user);
      if (!name) continue;

      const role =
        Array.isArray(user.roles) && user.roles[0]
          ? user.roles[0]
          : "Community member";

      mapped.push({
        uid: user.uid,
        name,
        role,
        photo: user.photo_url || null,
      });
    }

    return {
      items: mapped,
      hasMore: rows.length === PAGE_SIZE,
    };
  }, []);

  const refetch = useCallback(() => {
    if (!supabase) {
      setError(
        new Error("Supabase client is not initialised (missing env vars).")
      );
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    setFetchCount((c) => c + 1);
  }, []);

  const loadMore = useCallback(async () => {
    if (!supabase || loadingMoreRef.current || !hasMore) return;

    const reqId = requestIdRef.current;
    loadingMoreRef.current = true;
    setLoadingMore(true);

    try {
      const from = nextOffsetRef.current;
      const nextPage = await fetchOthersPage(from, coreUidsRef.current);

      if (!mountedRef.current || reqId !== requestIdRef.current) return;

      nextOffsetRef.current = from + PAGE_SIZE;
      setOthers((prev) => {
        const existingUids = new Set(prev.map((m) => m.uid));
        const uniqueNext = nextPage.items.filter((m) => !existingUids.has(m.uid));
        return [...prev, ...uniqueNext];
      });
      setHasMore(nextPage.hasMore);
    } catch (err) {
      if (!mountedRef.current || reqId !== requestIdRef.current) return;
      setError(err instanceof Error ? err : new Error("Failed to load more members."));
    } finally {
      loadingMoreRef.current = false;
      if (mountedRef.current && reqId === requestIdRef.current) {
        setLoadingMore(false);
      }
    }
  }, [fetchOthersPage, hasMore]);

  useEffect(() => {
    if (!supabase) return;

    const reqId = ++requestIdRef.current;

    async function loadInitial() {
      try {
        // 1. Fetch core_team_members first
        const { data: coreRows, error: coreError } = await supabase
          .from("core_team_members")
          .select(
            "id, user_uid, role, is_lead, sort_order, is_active, is_deleted"
          )
          .eq("is_active", true)
          .eq("is_deleted", false)
          .order("is_lead", { ascending: false })
          .order("sort_order", { ascending: true });

        if (coreError) throw coreError;
        if (!mountedRef.current || reqId !== requestIdRef.current) return;

        // Deduplicate by user_uid while preserving sort order
        const seenUids = new Set();
        const dedupedCore = [];
        for (const row of coreRows || []) {
          if (!row.user_uid || seenUids.has(row.user_uid)) continue;
          seenUids.add(row.user_uid);
          dedupedCore.push(row);
        }

        const coreUids = dedupedCore.map((r) => r.user_uid);
        coreUidsRef.current = coreUids;

        // 2. Fetch profiles for core team members
        const userMap = new Map();
        if (coreUids.length > 0) {
          const { data: coreUsers, error: coreUsersError } = await supabase
            .from("users")
            .select(USER_SELECT)
            .in("uid", coreUids);

          if (coreUsersError) throw coreUsersError;
          if (!mountedRef.current || reqId !== requestIdRef.current) return;

          for (const u of coreUsers || []) {
            userMap.set(u.uid, u);
          }
        }

        const formattedTeam = dedupedCore.map((row) => {
          const u = userMap.get(row.user_uid);
          const name = getTrimmedName(u) || "Team member";
          const role =
            row.role ||
            (Array.isArray(u?.roles) && u.roles[0]) ||
            "Core team";

          return {
            id: row.id || row.user_uid,
            uid: row.user_uid,
            name,
            role,
            photo: u?.photo_url || null,
          };
        });

        // 3. Fetch first page of other members
        const firstPage = await fetchOthersPage(0, coreUids);
        if (!mountedRef.current || reqId !== requestIdRef.current) return;

        nextOffsetRef.current = PAGE_SIZE;
        setTeam(formattedTeam);
        setOthers(firstPage.items);
        setHasMore(firstPage.hasMore);
        setError(null);
      } catch (err) {
        if (!mountedRef.current || reqId !== requestIdRef.current) return;
        setError(
          err instanceof Error ? err : new Error("Failed to load members.")
        );
      } finally {
        if (mountedRef.current && reqId === requestIdRef.current) {
          setLoading(false);
        }
      }
    }

    loadInitial();
  }, [fetchCount, fetchOthersPage]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        refetch();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [refetch]);

  return {
    team,
    others,
    loading,
    loadingMore,
    error,
    hasMore,
    loadMore,
    refetch,
  };
}
