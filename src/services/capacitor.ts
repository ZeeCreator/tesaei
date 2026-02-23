import { App } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Keyboard } from '@capacitor/keyboard';

// Setup Capacitor plugins
export const setupCapacitor = async () => {
  try {
    // Setup status bar
    await StatusBar.setStyle({ style: Style.Dark });
    await StatusBar.setBackgroundColor({ color: '#1a1a2e' });

    // Setup keyboard
    await Keyboard.setResizeMode({ mode: 'BODY' });
    await Keyboard.setScroll({ isDisabled: true });

    // Handle back button (Android)
    App.addListener('backButton', ({ canGoBack }) => {
      if (canGoBack) {
        window.history.back();
      } else {
        App.exitApp();
      }
    });
  } catch (error) {
    console.log('Capacitor setup error (web only):', error);
  }
};

export { App, StatusBar, Keyboard };
