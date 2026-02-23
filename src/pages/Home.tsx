import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonImg,
  IonLabel,
  IonText,
  IonBadge,
  IonSkeletonText,
  IonRefresher,
  IonRefresherContent,
  IonSpinner,
  IonIcon,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { star, flame, film } from 'ionicons/icons';
import { animeAPI } from '../services/api';
import { addToFavorites, getFavorites } from '../services/storage';

interface Anime {
  slug: string;
  title?: string;
  name?: string;
  image?: string;
  poster?: string;
  episode?: string;
  type?: string;
  rating?: string;
}

const Home: React.FC = () => {
  const history = useHistory();
  const [latestAnime, setLatestAnime] = useState<Anime[]>([]);
  const [popularAnime, setPopularAnime] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAnime = async () => {
    try {
      const [latest, popular] = await Promise.all([
        animeAPI.getLatestAnime(1, 20),
        animeAPI.getPopularAnime(1, 10),
      ]);
      setLatestAnime(latest.data || latest);
      setPopularAnime(popular.data || popular);
    } catch (error) {
      console.error('Error fetching anime:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAnime();
  }, []);

  const handleRefresh = async (event: CustomEvent) => {
    setRefreshing(true);
    await fetchAnime();
    event.detail.complete();
  };

  const navigateToDetail = (slug: string) => {
    history.push(`/detail/${slug}`);
  };

  const renderAnimeCard = (anime: Anime, index: number) => (
    <IonCol key={index} size="6" size-md="4" size-lg="3">
      <IonCard
        button
        onClick={() => navigateToDetail(anime.slug)}
        style={{ margin: 0, height: '100%' }}
      >
        <div style={{ position: 'relative' }}>
          <IonImg
            src={anime.image || anime.poster}
            alt={anime.title || anime.name}
            style={{
              width: '100%',
              height: '200px',
              objectFit: 'cover',
            }}
          />
          {anime.episode && (
            <IonBadge
              color="primary"
              style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                fontSize: '10px',
              }}
            >
              {anime.episode}
            </IonBadge>
          )}
        </div>
        <div style={{ padding: '8px' }}>
          <IonLabel>
            <h3
              style={{
                fontSize: '14px',
                fontWeight: 600,
                margin: 0,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {anime.title || anime.name}
            </h3>
            {anime.type && (
              <p
                style={{
                  fontSize: '12px',
                  color: '#a0a0a0',
                  margin: '4px 0 0 0',
                }}
              >
                {anime.type}
              </p>
            )}
          </IonLabel>
        </div>
      </IonCard>
    </IonCol>
  );

  const renderSkeleton = () => (
    <IonCol size="6" size-md="4" size-lg="3">
      <IonCard style={{ margin: 0 }}>
        <IonSkeletonText
          animated
          style={{ width: '100%', height: '200px', borderRadius: 0 }}
        />
        <div style={{ padding: '8px' }}>
          <IonSkeletonText animated style={{ width: '80%', height: '16px' }} />
          <IonSkeletonText
            animated
            style={{ width: '50%', height: '12px', marginTop: '4px' }}
          />
        </div>
      </IonCard>
    </IonCol>
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>ZANNIME</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent
            pullingIcon="caret-down-outline"
            refreshingSpinner="crescent"
          />
        </IonRefresher>

        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">ZANNIME</IonTitle>
          </IonToolbar>
        </IonHeader>

        {loading ? (
          <IonGrid>
            <IonRow>
              {Array.from({ length: 6 }).map((_, i) => renderSkeleton())}
            </IonRow>
          </IonGrid>
        ) : (
          <>
            {/* Popular Section */}
            <div style={{ padding: '16px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <IonIcon
                  icon={flame}
                  color="danger"
                  style={{ marginRight: '8px', fontSize: '20px' }}
                />
                <h2
                  style={{
                    margin: 0,
                    fontSize: '18px',
                    fontWeight: 'bold',
                  }}
                >
                  Popular
                </h2>
              </div>
              <IonGrid style={{ padding: 0 }}>
                <IonRow>
                  {popularAnime.map((anime, index) =>
                    renderAnimeCard(anime, index)
                  )}
                </IonRow>
              </IonGrid>
            </div>

            {/* Latest Section */}
            <div style={{ padding: '16px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <IonIcon
                  icon={film}
                  color="secondary"
                  style={{ marginRight: '8px', fontSize: '20px' }}
                />
                <h2
                  style={{
                    margin: 0,
                    fontSize: '18px',
                    fontWeight: 'bold',
                  }}
                >
                  Latest Episodes
                </h2>
              </div>
              <IonGrid style={{ padding: 0 }}>
                <IonRow>
                  {latestAnime.map((anime, index) =>
                    renderAnimeCard(anime, index)
                  )}
                </IonRow>
              </IonGrid>
            </div>
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Home;
