import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonCard,
  IonImg,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
  IonBadge,
  IonSpinner,
  IonChip,
  IonText,
} from '@ionic/react';
import { useParams, useHistory } from 'react-router-dom';
import { star, starOutline, play, download } from 'ionicons/icons';
import { animeAPI } from '../services/api';
import {
  addToFavorites,
  removeFromFavorites,
  isFavorite,
  saveDownload,
} from '../services/storage';

interface Episode {
  slug: string;
  title?: string;
  number?: number;
}

interface Anime {
  slug: string;
  title?: string;
  name?: string;
  image?: string;
  poster?: string;
  synopsis?: string;
  type?: string;
  status?: string;
  genres?: string[];
  episodes?: Episode[];
}

const Detail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const history = useHistory();
  const [anime, setAnime] = useState<Anime | null>(null);
  const [loading, setLoading] = useState(true);
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    fetchDetail();
  }, [slug]);

  useEffect(() => {
    if (anime) {
      checkFavorite();
    }
  }, [anime]);

  const fetchDetail = async () => {
    try {
      setLoading(true);
      const response = await animeAPI.getAnimeBySlug(slug);
      setAnime(response.data || response);
    } catch (error) {
      console.error('Error fetching detail:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkFavorite = async () => {
    const isFav = await isFavorite(anime?.slug || '');
    setFavorited(isFav);
  };

  const handleFavorite = async () => {
    if (!anime) return;

    if (favorited) {
      await removeFromFavorites(anime.slug);
      setFavorited(false);
    } else {
      await addToFavorites({
        id: anime.slug,
        title: anime.title || anime.name,
        image: anime.image || anime.poster,
        slug: anime.slug,
      });
      setFavorited(true);
    }
  };

  const handleWatch = (episodeSlug: string) => {
    history.push(`/player/${slug}/${episodeSlug}`);
  };

  const handleDownload = async (episode: Episode) => {
    if (!anime) return;

    await saveDownload({
      id: `${anime.slug}-${episode.slug}`,
      title: anime.title || anime.name,
      episode: episode.title || `Episode ${episode.number}`,
      image: anime.image || anime.poster,
      animeSlug: slug,
      episodeSlug: episode.slug,
      downloadDate: new Date().toLocaleDateString(),
    });

    // Show toast or alert
    alert('Download started!');
  };

  if (loading) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonBackButton defaultHref="/home" />
            </IonButtons>
            <IonTitle>Detail Anime</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
            }}
          >
            <IonSpinner name="crescent" color="primary" />
          </div>
        </IonContent>
      </IonPage>
    );
  }

  if (!anime) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonBackButton defaultHref="/home" />
            </IonButtons>
            <IonTitle>Detail Anime</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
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
              <h2 style={{ fontSize: '48px', margin: '0 0 16px 0' }}>😕</h2>
              <h3>Anime not found</h3>
            </IonText>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Detail Anime</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonCard>
          <div style={{ display: 'flex', padding: '16px' }}>
            <IonImg
              src={anime.image || anime.poster}
              alt={anime.title || anime.name}
              style={{
                width: '140px',
                height: '200px',
                objectFit: 'cover',
                borderRadius: '8px',
              }}
            />
            <div style={{ marginLeft: '16px', flex: 1 }}>
              <IonCardTitle
                style={{
                  fontSize: '18px',
                  marginBottom: '8px',
                  lineHeight: '1.4',
                }}
              >
                {anime.title || anime.name}
              </IonCardTitle>
              {anime.type && (
                <IonCardSubtitle style={{ marginBottom: '4px' }}>
                  {anime.type}
                </IonCardSubtitle>
              )}
              {anime.status && (
                <IonBadge color={anime.status === 'Ongoing' ? 'success' : 'secondary'}>
                  {anime.status}
                </IonBadge>
              )}
            </div>
          </div>

          <IonCardContent style={{ paddingTop: 0 }}>
            <IonButton
              expand="block"
              color={favorited ? 'primary' : 'medium'}
              onClick={handleFavorite}
              style={{ marginBottom: '16px' }}
            >
              <IonIcon
                slot="start"
                icon={favorited ? star : starOutline}
              />
              {favorited ? 'Favorited' : 'Add to Favorite'}
            </IonButton>
          </IonCardContent>
        </IonCard>

        {anime.synopsis && (
          <div style={{ padding: '0 16px 16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>
              Synopsis
            </h3>
            <IonText color="medium">
              <p style={{ lineHeight: '1.6', fontSize: '14px' }}>{anime.synopsis}</p>
            </IonText>
          </div>
        )}

        {anime.genres && anime.genres.length > 0 && (
          <div style={{ padding: '0 16px 16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>
              Genres
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {anime.genres.map((genre, index) => (
                <IonChip key={index} color="primary">
                  <IonLabel>{genre}</IonLabel>
                </IonChip>
              ))}
            </div>
          </div>
        )}

        {anime.episodes && anime.episodes.length > 0 && (
          <div style={{ padding: '0 16px 16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>
              Episodes ({anime.episodes.length})
            </h3>
            <IonList>
              {anime.episodes.map((episode, index) => (
                <IonItem key={index} style={{ marginBottom: '8px', borderRadius: '8px' }}>
                  <IonLabel>
                    <h3 style={{ fontSize: '14px', fontWeight: 600 }}>
                      {episode.title || `Episode ${episode.number || index + 1}`}
                    </h3>
                  </IonLabel>
                  <IonButton
                    slot="end"
                    fill="clear"
                    color="primary"
                    onClick={() => handleWatch(episode.slug)}
                  >
                    <IonIcon slot="icon-only" icon={play} />
                  </IonButton>
                  <IonButton
                    slot="end"
                    fill="clear"
                    color="secondary"
                    onClick={() => handleDownload(episode)}
                  >
                    <IonIcon slot="icon-only" icon={download} />
                  </IonButton>
                </IonItem>
              ))}
            </IonList>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Detail;
