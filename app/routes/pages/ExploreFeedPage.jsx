// src/menu/feed/ExploreFeedPage.jsx
// or: app/routes/pages/ExploreFeedPage.jsx

/** @typedef {import("../../types/post").PostOverview} PostOverview */

import React from "react";
import { useNavigate } from "react-router";

import { useGetExploreFeedQuery } from "../../services/postsApi";
import usePostActions from "../../hooks/posts/usePostActions";

import PostCard from "../posts/components/PostCard";
import "../../styles/pages/feed.css";

const ExploreFeedPage = () => {
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetExploreFeedQuery(
    {
      page: 1,
      limit: 20,
    },
    {
      skip: false,
      refetchOnReconnect: true,
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,

      // Optional for now. We can remove later if feed traffic becomes heavy.
      pollingInterval: 60000,
    }
  );

  const {
    toggleBookmarkPost,
    toggleDislikePost,
    toggleLikePost,
  } = usePostActions();

  const posts = data?.posts || [];
  const meta = data?.meta || null;

  if (isLoading) {
    return (
      <section className="feed" aria-label="Explore Feed">
        <div className="feed__inner">
          <div className="feed__state">Loading explore feed...</div>
        </div>
      </section>
    );
  }

  if (isError) {
    console.log("Explore feed error:", error);

    return (
      <section className="feed" aria-label="Explore Feed">
        <div className="feed__inner">
          <div className="feed__state feed__state--error">
            <p>Error: {error?.message || "Something went wrong"}</p>

            <button
              type="button"
              className="feed__retry-btn"
              onClick={refetch}
            >
              Try again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="feed" aria-label="Explore Feed">
      <div className="feed__inner">
        <header className="feed__header">
          <div>
            <h1 className="feed__title">Explore Feed</h1>
            <p className="feed__subtitle">
              Discover public posts, businesses, and conversations across
              Sokoni.
            </p>
          </div>

          {isFetching && (
            <span className="feed__syncing">Refreshing...</span>
          )}
        </header>

        {posts.length === 0 ? (
          <div className="feed__state">
            <p>No explore posts yet.</p>
          </div>
        ) : (
          <div className="feed__list">
            {posts.map(
              /** @param {PostOverview} post */
              (post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onToggleBookmarkPost={toggleBookmarkPost}
                  onToggleLikePost={toggleLikePost}
                  onToggleDislikePost={toggleDislikePost}
                  onOpenDetails={() => navigate(`/posts/${post.id}`)}
                />
              )
            )}
          </div>
        )}

        {meta && (
          <footer className="feed__meta">
            Page {meta.page} of {meta.totalPages}
          </footer>
        )}
      </div>
    </section>
  );
};

export default ExploreFeedPage;