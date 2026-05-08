// app/routes/guest/GuestExploreFeedPage.jsx

import React from "react";
import { useNavigate } from "react-router";
import "../../styles/guest/guest-feed.css";

import { useGetExploreFeedQuery } from "../../services/postsApi";
import PostCard from "../posts/components/PostCard";

const GuestExploreFeedPage = () => {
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

      // TODO: Remove later if explore does not need it.
      pollingInterval: 60000,
    }
  );

  const posts = data?.posts || [];
  const meta = data?.meta || null;

  if (isLoading) {
    return (
      <section className="guest-feed" aria-label="Guest Explore Feed">
        <div className="guest-feed__inner">
          <div className="guest-feed__state">Loading explore feed...</div>
        </div>
      </section>
    );
  }

  if (isError) {
    console.log("Guest explore feed error:", error);

    return (
      <section className="guest-feed" aria-label="Guest Explore Feed">
        <div className="guest-feed__inner">
          <div className="guest-feed__state guest-feed__state--error">
            <p>We could not load the explore feed.</p>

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
    <section className="guest-feed" aria-label="Guest Explore Feed">
      <div className="guest-feed__inner">
        <header className="guest-feed__header">
          <div>
            <h1 className="guest-feed__title">Explore Feed</h1>
            <p className="guest-feed__subtitle">
              Discover public posts, businesses, and conversations across the
              platform.
            </p>
          </div>

          {isFetching && (
            <span className="guest-feed__syncing">Refreshing...</span>
          )}
        </header>

        {posts.length === 0 ? (
          <div className="guest-feed__state">
            <p>No explore posts yet.</p>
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

export default GuestExploreFeedPage;