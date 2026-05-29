import React, {
  useEffect,
  useState,
} from 'react'

import {
  Heart,
  MessageSquare,
  Trash2,
  Search,
} from 'lucide-react'


function FeedModeration() {

  const [feeds, setFeeds] =
    useState([])

  const [search, setSearch] =
    useState('')

  // =========================
  // Fetch Feeds
  // =========================

  useEffect(() => {

    const loadFeeds = async () => {


      try {

        const response =
          await fetch(
            'http://localhost:5000/api/feed'
          )

        const data =
          await response.json()

        setFeeds(data.feeds)

      } catch (error) {

        console.log(error)

      }


    }

    loadFeeds()

  }, [])

  // =========================
  // Delete Feed
  // =========================

  const handleDeleteFeed =
    async (
      id,
      author
    ) => {


      const confirmDelete =
        window.confirm(
          `Hapus postingan dari "${author}" ?`
        )

      if (!confirmDelete)
        return

      try {

        const response =
          await fetch(
            `http://localhost:5000/api/feed/admin/feeds/${id}`,
            {
              method: 'DELETE',

              headers: {

                Authorization:
                  `Bearer ${localStorage.getItem('token')}`,

              },

            }
          )

        const data =
          await response.json()

        alert(data.message)

        // Remove feed from state
        setFeeds(

          feeds.filter(
            (feed) =>
              feed._id !== id
          )

        )

      } catch (error) {

        console.log(error)

      }


    }

  // =========================
  // Search Filter
  // =========================

  const filteredFeeds =
    feeds.filter((feed) => {


      const content =
        feed.content || ''

      const username =
        feed.user?.fullName || ''

      return (

        username
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        content
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

      )


    })



  return (


    <div className="glass-card amber-glow">

      {/* Header */}

      <div
        className="chart-header"
        style={{
          marginBottom: '1.5rem'
        }}
      >

        <h3 className="chart-title">
          Kelola Feed Komunitas
        </h3>

      </div>

      {/* Search */}

      <div
        className="search-wrapper"
        style={{
          maxWidth: '400px',
          marginBottom: '1.5rem'
        }}
      >

        <span className="search-icon">
          <Search size={18} />
        </span>

        <input
          type="text"
          className="search-input"
          placeholder="Cari postingan..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* Feed List */}

      <div className="feed-grid">

        {
          filteredFeeds.map(
            (feed) => (

              <div
                key={feed._id}
                className="glass-card feed-card"
              >

                {/* Author */}

                <div className="feed-author">

                  <img
                    src={
                      feed.user?.profilePicture
                    }

                    alt={
                      feed.user?.fullName
                    }

                    className="feed-author-avatar"
                  />

                  <div className="feed-author-info">

                    <span className="feed-author-name">

                      {
                        feed.user?.fullName
                      }

                    </span>

                    <span className="feed-author-role">

                      @
                      {
                        feed.user?.username
                      }

                    </span>

                  </div>

                </div>

                {/* Content */}

                <p
                  className="feed-text"
                  style={{
                    flex: 1
                  }}
                >

                  {feed.content}

                </p>

                {/* Image */}

                {feed.image && (

                  <img
                    src={feed.image}
                    alt="Feed"
                    className="feed-image"
                  />

                )}

                {/* Footer */}

                <div className="feed-footer">

                  <div className="feed-meta-group">

                    <span className="feed-meta-item">

                      <Heart size={14} />

                      {feed.likes?.length || 0}

                    </span>

                    <span className="feed-meta-item">

                      <MessageSquare size={14} />

                      {
                        feed.comments?.length || 0
                      }

                    </span>

                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >

                    <span
                      style={{
                        fontSize: '0.7rem'
                      }}
                    >

                      {
                        new Date(
                          feed.createdAt
                        ).toLocaleDateString(
                          'id-ID',
                          {
                            day: 'numeric',
                            month: 'short'
                          }
                        )
                      }

                    </span>

                    <button
                      className="btn-action delete"

                      onClick={() =>
                        handleDeleteFeed(
                          feed._id,
                          feed.user?.fullName
                        )
                      }
                    >

                      <Trash2 size={15} />

                    </button>

                  </div>

                </div>

              </div>

            )
          )
        }

      </div>

    </div>


  )

}

export default FeedModeration
