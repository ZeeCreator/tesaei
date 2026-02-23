import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonImg,
  IonLabel,
  IonIcon,
  IonText,
  IonButton,
  IonAlert,
} from '@ionic/react';
import { trash, play } from 'ionicons/icons';
import { getDownloads, removeDownload } from '../services/storage';
import { useHistory } from 'react-router-dom';

interface Download {
  id: string;
  title: string;
  episode: string;
  image: string;
  downloadDate: string;
  animeSlug: string;
  episodeSlug: string;
}

const Downloads: React.FC = () => {
  const history = useHistory();
  const [downloads, setDownloads] = useState<Download[]>([]);
  const [showAlert, setShowAlert] = useState(false);
  const [downloadToDelete, setDownloadToDelete] = useState<string | null>(null);

  useEffect(() => {
    loadDownloads();
  }, []);

  const loadDownloads = async () => {
    const savedDownloads = await getDownloads();
    setDownloads(savedDownloads);
  };

  const confirmDelete = (id: string) => {
    setDownloadToDelete(id);
    setShowAlert(true);
  };

  const handleDelete = async () => {
    if (downloadToDelete) {
      await removeDownload(downloadToDelete);
      loadDownloads();
      setShowAlert(false);
      setDownloadToDelete(null);
    }
  };

  const handleWatch = (download: Download) => {
    history.push(`/player/${download.animeSlug}/${download.episodeSlug}`);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Downloads</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Downloads</IonTitle>
          </IonToolbar>
        </IonHeader>

        {downloads.length === 0 ? (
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
              <h2 style={{ fontSize: '64px', margin: '0 0 16px 0' }}>📥</h2>
              <h3>No downloads yet</h3>
              <p>Downloaded episodes will appear here</p>
            </IonText>
          </div>
        ) : (
          <IonList>
            {downloads.map((download) => (
              <IonItem
                key={download.id}
                style={{
                  marginBottom: '8px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                }}
              >
                <IonImg
                  slot="start"
                  src={download.image}
                  alt={download.title}
                  style={{
                    width: '100px',
                    height: '140px',
                    objectFit: 'cover',
                    borderRadius: '4px',
                  }}
                />
                <IonLabel style={{ marginLeft: '12px', flex: 1 }}>
                  <h3
                    style={{
                      fontSize: '16px',
                      fontWeight: 600,
                      marginBottom: '4px',
                    }}
                  >
                    {download.title}
                  </h3>
                  <p style={{ fontSize: '14px', margin: '4px 0', color: '#a0a0a0' }}>
                    {download.episode}
                  </p>
                  <p
                    style={{
                      fontSize: '12px',
                      margin: '8px 0 0 0',
                      color: '#FF6B6B',
                    }}
                  >
                    Downloaded: {download.downloadDate}
                  </p>
                </IonLabel>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <IonButton
                    fill="clear"
                    color="primary"
                    onClick={() => handleWatch(download)}
                  >
                    <IonIcon slot="icon-only" icon={play} />
                  </IonButton>
                  <IonButton
                    fill="clear"
                    color="danger"
                    onClick={() => confirmDelete(download.id)}
                  >
                    <IonIcon slot="icon-only" icon={trash} />
                  </IonButton>
                </div>
              </IonItem>
            ))}
          </IonList>
        )}

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Remove Download"
          message="Are you sure you want to remove this download?"
          buttons={[
            {
              text: 'Cancel',
              role: 'cancel',
            },
            {
              text: 'Remove',
              role: 'destructive',
              handler: handleDelete,
            },
          ]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Downloads;
