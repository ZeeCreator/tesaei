import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonSpinner,
  IonText,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
} from '@ionic/react';
import { useParams } from 'react-router-dom';
import { animeAPI } from '../services/api';
import { saveToHistory } from '../services/storage';

const Player: React.FC = () => {
  const { slug, episode } = useParams<{ slug: string; episode: string }>();
  const [loading, setLoading] = useState(true);
  const [episodeData, setEpisodeData] = useState<any>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchEpisode();
  }, [slug, episode]);

  const fetchEpisode = async () => {
    try {
      setLoading(true);
      setError(false);
      const response = await animeAPI.getEpisode(slug, episode);
      const data = response.data || response;
      setEpisodeData(data);

      // Extract video URL
      const url = data.videoUrl || data.embed || data.streamUrl;
      setVideoUrl(url);

      // Save to history
      await saveToHistory({
        id: `${slug}-${episode}`,
        title: data.title || `Episode ${episode}`,
        animeSlug: slug,
        episodeSlug: episode,
        image: data.image,
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Error fetching episode:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonBackButton defaultHref={`/detail/${slug}`} />
            </IonButtons>
            <IonTitle>Now Playing</IonTitle>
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

  if (error || !videoUrl) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonBackButton defaultHref={`/detail/${slug}`} />
            </IonButtons>
            <IonTitle>Now Playing</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              padding: '64px 16px',
              textAlign: 'center',
            }}
          >
            <IonText color="medium">
              <h2 style={{ fontSize: '48px', margin: '0 0 16px 0' }}>⚠️</h2>
              <h3>Video not available</h3>
              <p>Please try again later</p>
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
            <IonBackButton defaultHref={`/detail/${slug}`} />
          </IonButtons>
          <IonTitle>Now Playing</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div
          style={{
            position: 'relative',
            width: '100%',
            paddingTop: '56.25%',
            background: '#000',
          }}
        >
          <iframe
            src={videoUrl}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 'none',
            }}
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            title="Video Player"
          />
        </div>

        {episodeData && (
          <IonCard>
            <IonCardHeader>
              <IonCardTitle style={{ fontSize: '16px' }}>
                {episodeData.title || `Episode ${episode}`}
              </IonCardTitle>
            </IonCardHeader>
            {episodeData.synopsis && (
              <IonCardContent>
                <IonText color="medium">
                  <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                    {episodeData.synopsis}
                  </p>
                </IonText>
              </IonCardContent>
            )}
          </IonCard>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Player;
