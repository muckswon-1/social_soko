// src/menu/feed/HomeFeedPage.jsx
// or: app/routes/pages/HomeFeedPage.jsx

/** @typedef {import("../../types/post").PostOverview} PostOverview */

import React from "react";
import { useNavigate } from "react-router";

import { useGetHomeFeedQuery } from "../../services/postsApi";
import usePostActions from "../../hooks/posts/usePostActions";

import PostCard from "../posts/components/PostCard";
import "../../styles/pages/feed.css";

const HomeFeedPage = () => {
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetHomeFeedQuery(
    {
      page: 1,
      limit: 20,
    },
    {
      skip: false,
      refetchOnReconnect: true,
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,

      // Optional for logged-in home feed. Keep light for now.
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
      <section className="feed" aria-label="Home Feed">
        <div className="feed__inner">
          <div className="feed__state">Loading home feed...</div>
        </div>
      </section>
    );
  }

  if (isError) {
    console.log("Home feed error:", error);

    return (
      <section className="feed" aria-label="Home Feed">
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
    <section className="feed" aria-label="Home Feed">
      <div className="feed__inner">
        <header className="feed__header">
          <div>
            <h1 className="feed__title">Home Feed</h1>
            <p className="feed__subtitle">
              Posts from businesses, members, and communities you can interact
              with.
            </p>
          </div>

          {isFetching && (
            <span className="feed__syncing">Refreshing...</span>
          )}
        </header>

        {posts.length === 0 ? (
          <div className="feed__state">
            <p>No posts yet.</p>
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

export default HomeFeedPage;