import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Sparkles,
  Search,
  Check,
} from 'lucide-react'

import competitionCategories
  from '../../utils/competitionCategories'

function OnboardingPage() {

  const navigate =
    useNavigate()

  const [selectedPrefs, setSelectedPrefs] =
    useState([])

  const [search, setSearch] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  // =========================
  // Toggle Preference
  // =========================

  const togglePreference =
    (category) => {

      if (
        selectedPrefs.includes(category)
      ) {

        setSelectedPrefs(

          selectedPrefs.filter(
            (item) =>
              item !== category
          )

        )

      } else {

        setSelectedPrefs([
          ...selectedPrefs,
          category,
        ])

      }

    }

  // =========================
  // Filter Categories
  // =========================

  const filteredCategories =

    competitionCategories.filter(
      (cat) =>

        cat
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    )

  // =========================
  // Save Preferences
  // =========================

  const handleContinue =
    async () => {

      try {

        setLoading(true)

        const response =
          await fetch(
            'http://localhost:5000/api/auth/preferences',
            {
              method: 'PATCH',

              headers: {

                'Content-Type':
                  'application/json',

                Authorization:
                  `Bearer ${localStorage.getItem('token')}`,

              },

              body: JSON.stringify({

                preferences:
                  selectedPrefs,

              }),

            }
          )

        if (!response.ok) {

          throw new Error(
            'Failed to save preferences'
          )

        }

        navigate('/dashboard')

      } catch (error) {

        console.log(error)

        alert(
          'Gagal menyimpan preferensi'
        )

      } finally {

        setLoading(false)

      }

    }

  return (

    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(to bottom right, #0f172a, #111827)',
        padding: '2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >

      <div
        style={{
          width: '100%',
          maxWidth: '1100px',
          background:
            'rgba(15, 23, 42, 0.75)',
          border:
            '1px solid rgba(255,255,255,0.08)',
          borderRadius: '28px',
          padding: '2rem',
          backdropFilter: 'blur(20px)',
        }}
      >

        {/* Header */}

        <div
          style={{
            textAlign: 'center',
            marginBottom: '2rem',
          }}
        >

          <div
            style={{
              width: '74px',
              height: '74px',
              borderRadius: '22px',
              background:
                'linear-gradient(to right, #8b5cf6, #ec4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
            }}
          >

            <Sparkles
              size={34}
              color="#fff"
            />

          </div>

          <h1
            style={{
              fontSize: '2.2rem',
              fontWeight: 800,
              color: '#fff',
              marginBottom: '10px',
            }}
          >

            Pilih Minat Kompetisimu

          </h1>

          <p
            style={{
              color: '#94a3b8',
              fontSize: '1rem',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >

            Teemo akan mempersonalisasi rekomendasi lomba,
            kolaborasi tim, dan feed komunitas berdasarkan
            kategori yang kamu sukai.

          </p>

        </div>

        {/* Search */}

        <div
          style={{
            position: 'relative',
            marginBottom: '2rem',
          }}
        >

          <Search
            size={18}
            style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#94a3b8',
            }}
          />

          <input
            type="text"
            placeholder="Cari kategori lomba..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            style={{
              width: '100%',
              padding: '1rem 1rem 1rem 3rem',
              borderRadius: '16px',
              border:
                '1px solid rgba(255,255,255,0.08)',
              background:
                'rgba(255,255,255,0.04)',
              color: '#fff',
              outline: 'none',
              fontSize: '0.95rem',
            }}
          />

        </div>

        {/* Categories */}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            maxHeight: '420px',
            overflowY: 'auto',
            paddingRight: '6px',
          }}
        >

          {
            filteredCategories.map(
              (category) => {

                const active =
                  selectedPrefs.includes(
                    category
                  )

                return (

                  <button
                    key={category}
                    onClick={() =>
                      togglePreference(
                        category
                      )
                    }
                    style={{
                      padding:
                        '0.8rem 1rem',
                      borderRadius: '999px',
                      border: active
                        ? '1px solid #8b5cf6'
                        : '1px solid rgba(255,255,255,0.08)',
                      background: active
                        ? 'linear-gradient(to right, rgba(139,92,246,0.25), rgba(236,72,153,0.2))'
                        : 'rgba(255,255,255,0.04)',
                      color:
                        active
                          ? '#fff'
                          : '#cbd5e1',
                      cursor: 'pointer',
                      transition: '0.2s',
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >

                    {
                      active && (
                        <Check size={15} />
                      )
                    }

                    {category}

                  </button>

                )

              }
            )
          }

        </div>

        {/* Footer */}

        <div
          style={{
            marginTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >

          <div>

            <span
              style={{
                color: '#fff',
                fontWeight: 700,
                fontSize: '1rem',
              }}
            >

              {
                selectedPrefs.length
              }

            </span>

            <span
              style={{
                color: '#94a3b8',
                marginLeft: '6px',
              }}
            >

              kategori dipilih

            </span>

          </div>

          <button
            onClick={handleContinue}
            disabled={
              selectedPrefs.length === 0
              ||
              loading
            }
            style={{
              padding:
                '0.95rem 1.7rem',
              borderRadius: '16px',
              border: 'none',
              background:
                'linear-gradient(to right, #8b5cf6, #ec4899)',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
              opacity:
                selectedPrefs.length === 0
                  ? 0.5
                  : 1,
              fontSize: '0.95rem',
            }}
          >

            {
              loading
                ? 'Menyimpan...'
                : 'Lanjut ke Dashboard'
            }

          </button>

        </div>

      </div>

    </div>

  )

}

export default OnboardingPage