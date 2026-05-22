import {
  useState,
  useEffect,
} from "react";

import Navbar
  from "../components/Navbar";

import CreatePost
  from "../components/CreatePost";

import PostList
  from "../components/PostList";

export default function FeedPage() {

  const [posts, setPosts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // =========================
  // Get Feeds
  // =========================

  useEffect(() => {

    const fetchFeeds =
      async () => {

        try {

          const response =
            await fetch(
              "http://localhost:5000/api/feed"
            );

          const data =
            await response.json();

          setPosts(
            data.feeds || []
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    fetchFeeds();

  }, []);

  // =========================
  // Create Post
  // =========================

  const handleCreatePost =
    (newPost) => {

      setPosts((prev) => [
        newPost,
        ...prev,
      ]);

    };

  // =========================

  return (

    <>
      <Navbar />

      <div className="max-w-3xl mx-auto px-6 my-8">

        <CreatePost
          onCreate={
            handleCreatePost
          }
        />

        <PostList
          posts={posts}
          loading={loading}
        />

      </div>
    </>

  );

}