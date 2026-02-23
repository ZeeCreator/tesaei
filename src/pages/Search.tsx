import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonList,
  IonItem,
  IonImg,
  IonLabel,
  IonText,
  IonSpinner,
  IonBadge,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { animeAPI } from '../services/api';

interface Anime {
  slug: string;
  title?: string;
  name?: string;
  image?: string;
  poster?: string;
  episode?: string;
  type?: string;
}

const Search: React.FC = () => {
  const history = useHistory();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const searchAnime = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    try {
      setLoading(true);
      setHasSearched(true);
      const response = await animeAPI.searchAnime(searchQuery);
      setResults(response.data || response);
    } catch (error) {
      console.error('Error searching anime:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (event: CustomEvent) => {
    const value = event.detail.value;
    setQuery(value);

    const delayDebounce = setTimeout(() => {
      searchAnime(value);
    }, 500);

    return () => clearTimeout(delayDebounce);
  };

  const navigateToDetail = (slug: string) => {
    history.push(`/detail/${slug}`);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Cari Anime</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Cari Anime</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div style={{ padding: '16px', background: '#16213e' }}>
          <IonSearchbar
            value={query}
            onIonInput={handleSearch}
            placeholder="Search anime..."
            color="primary"
            animated
            style={{
              background: '#1a1a2e',
              borderRadius: '8px',
            }}
          />
        </div>

        {loading && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              padding: '32px',
            }}
          >
            <IonSpinner name="crescent" color="primary" />
          </div>
        )}

        {!loading && hasSearched && results.length === 0 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '64px 16px',
              textAlign: 'center',
            }}
          >
            <IonText color="medium">
              <h2 style={{ fontSize: '48px', margin: '0 0 16px 0' }}>🔍</h2>
              <h3>No results found</h3>
              <p>Try searching with different keywords</p>
            </IonText>
          </div>
        )}

        {!loading && !hasSearched && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '64px 16px',
              textAlign: 'center',
            }}
          >
            <IonText color="medium">
              <h2 style={{ fontSize: '48px', margin: '0 0 16px 0' }}>🎬</h2>
              <h3>Search for your favorite anime</h3>
              <p>Find and watch thousands of anime</p>
            </IonText>
          </div>
        )}

        {!loading && results.length > 0 && (
          <IonList>
            {results.map((anime, index) => (
              <IonItem
                key={index}
                button
                onClick={() => navigateToDetail(anime.slug)}
                style={{
                  marginBottom: '8px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                }}
              >
                <IonImg
                  slot="start"
                  src={anime.image || anime.poster}
                  alt={anime.title || anime.name}
                  style={{
                    width: '80px',
                    height: '110px',
                    objectFit: 'cover',
                    borderRadius: '4px',
                  }}
                />
                <IonLabel style={{ marginLeft: '12px' }}>
                  <h2
                    style={{
                      fontSize: '16px',
                      fontWeight: 600,
                      marginBottom: '4px',
                    }}
                  >
                    {anime.title || anime.name}
                  </h2>
                  {anime.episode && (
                    <p style={{ fontSize: '14px', margin: '4px 0' }}>
                      Episode: {anime.episode}
                    </p>
                  )}
                  {anime.type && (
                    <IonBadge color="primary">{anime.type}</IonBadge>
                  )}
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Search;
