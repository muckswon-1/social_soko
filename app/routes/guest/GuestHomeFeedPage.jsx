// src/routes/guest/GuestHomeFeedPage.jsx

import React from "react";
import { useNavigate } from "react-router";
import { useGetHomeFeedQuery } from "../../services/postsApi";
import PostCard from "../posts/components/PostCard";
import "../../styles/guest/guest-feed.css";

const GuestHomeFeedPage = () => {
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
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
      refetchOnReconnect: true,
       skipPollingIfUnfocused: true,
    }
  );

  const posts = data?.posts || [];
  const meta = data?.meta || null;


  if (isLoading) {
    return (
      <section className="guest-feed" aria-label="Guest Home Feed">
        <div className="guest-feed__inner">
          <div className="guest-feed__state">Loading home feed...</div>
        </div>
      </section>
    );
  }

  if (isError) {

    return (
      <section className="guest-feed" aria-label="Guest Home Feed">
        <div className="guest-feed__inner">
          <div className="guest-feed__state guest-feed__state--error">
            <p>We could not load the home feed.</p>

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
    <section className="guest-feed" aria-label="Guest Home Feed">
      <div className="guest-feed__inner">
        <header className="guest-feed__header">
          <div>
            <h1 className="guest-feed__title">Home Feed</h1>
            <p className="guest-feed__subtitle">
              Browse public posts from businesses and members.
            </p>
          </div>

          {isFetching && (
            <span className="guest-feed__syncing">Refreshing...</span>
          )}
        </header>

        {posts.length === 0 ? (
          <div className="guest-feed__state">
            <p>No public posts yet.</p>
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

export default GuestHomeFeedPage;