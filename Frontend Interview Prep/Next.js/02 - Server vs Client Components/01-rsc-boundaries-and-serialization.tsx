import React from "react";

/**
 * Topic: Keeping Heavy Data Server-Side & Passing Serializable Props to Client Leaves
 */
interface SerializableUserDTO {
  id: string;
  name: string;
  joinedIso: string; // pass ISO string across RSC boundary, not non-plain class instances
}

// Client leaf component ("use client" at top of file in real Next.js project)
export function FollowButton({ userId, initialFollowing }: { userId: string; initialFollowing: boolean }) {
  return (
    <button type="button" data-user-id={userId}>
      {initialFollowing ? "Following" : "Follow"}
    </button>
  );
}

// Server component: DB fetch & heavy markdown parsing stay off the client JS bundle
export async function UserCardServer({ user }: { user: SerializableUserDTO }) {
  return (
    <section>
      <h3>{user.name}</h3>
      <time dateTime={user.joinedIso}>{user.joinedIso.slice(0, 10)}</time>
      <FollowButton userId={user.id} initialFollowing={false} />
    </section>
  );
}
