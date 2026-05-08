// app/routes/guest/GuestPopularFeedPage.jsx

import React from "react";
import { useNavigate } from "react-router";
import "../../styles/guest/guest-feed.css";

import { useGetPopularFeedQuery } from "../../services/postsApi";
import PostCard from "../posts/components/PostCard";

const GuestPopularFeedPage = () => {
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

      // Refetch when internet reconnects
      refetchOnReconnect: true,

      // Refetch when user leaves and comes back to tab/window
      refetchOnFocus: true,

      // Refetch when component remounts or page is revisited
      refetchOnMountOrArgChange: true,

      // Optional: light polling every 60 seconds while page is open
      pollingInterval: 60000,
    }
  );

  const posts = data?.posts || [];
  const meta = data?.meta || null;

  if (isLoading) {
    return (
      <section className="guest-feed" aria-label="Guest Popular Feed">
        <div className="guest-feed__inner">
          <div className="guest-feed__state">Loading popular feed...</div>
        </div>
      </section>
    );
  }

  if (isError) {
    console.log("Guest popular feed error:", error);

    return (
      <section className="guest-feed" aria-label="Guest Popular Feed">
        <div className="guest-feed__inner">
          <div className="guest-feed__state guest-feed__state--error">
            <p>We could not load the popular feed.</p>

            <button
              type="button"
              className="guest-feed__retry-btn"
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
    <section className="guest-feed" aria-label="Guest Popular Feed">
      <div className="guest-feed__inner">
        <header className="guest-feed__header">
          <div>
            <h1 className="guest-feed__title">Popular Feed</h1>
            <p className="guest-feed__subtitle">
              Trending public posts from across the platform.
            </p>
          </div>

          {isFetching && (
            <span className="guest-feed__syncing">Refreshing...</span>
          )}
        </header>

        {posts.length === 0 ? (
          <div className="guest-feed__state">
            <p>No popular posts yet.</p>
          </div>
        ) : (
          <div className="guest-feed__list">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onOpenDetails={() => {
                  navigate(`/posts/${post.id}`);
                }}
              />
            ))}
          </div>
        )}

        {meta && (
          <footer className="guest-feed__meta">
            Page {meta.page} of {meta.totalPages}
          </footer>
        )}
      </div>
    </section>
  );
};

export default GuestPopularFeedPage;