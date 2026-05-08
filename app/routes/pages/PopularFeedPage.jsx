// app/routes/pages/PopularFeedPage.jsx

/** @typedef {import("../../types/post").PostOverview} PostOverview */

import React from "react";
import { useNavigate } from "react-router";

import { useGetPopularFeedQuery } from "../../services/postsApi";
import usePostActions from "../../hooks/posts/usePostActions";

import PostCard from "../posts/components/PostCard";
import "../../styles/pages/feed.css";

const PopularFeedPage = () => {
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetPopularFeedQuery(
    {
      page: 1,
      limit: 20,
    },
    {
      skip: false,
      refetchOnReconnect: true,
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,

      // Optional for now. Remove later if popular feed traffic gets heavy.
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
      <section className="feed" aria-label="Popular Feed">
        <div className="feed__inner">
          <div className="feed__state">Loading popular feed...</div>
        </div>
      </section>
    );
  }

  if (isError) {
    console.log("Popular feed error:", error);

    return (
      <section className="feed" aria-label="Popular Feed">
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
    <section className="feed" aria-label="Popular Feed">
      <div className="feed__inner">
        <header className="feed__header">
          <div className="feed__header-main">
            <h1 className="feed__title">Popular Feed</h1>
            <p className="feed__subtitle">
              See the posts getting the most engagement across Sokoni.
            </p>
          </div>

          <div className="feed__header-actions">
            {isFetching && (
              <span className="feed__syncing">Refreshing...</span>
            )}
          </div>
        </header>

        {posts.length === 0 ? (
          <div className="feed__state">
            <p>No popular posts yet.</p>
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

export default PopularFeedPage;