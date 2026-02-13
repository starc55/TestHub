
const SOUNDS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  success: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  error: 'https://assets.mixkit.co/active_storage/sfx/2573/2573-preview.mp3',
  select: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  whoosh: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3',
};

class AudioService {
  private audioCache: Record<string, HTMLAudioElement> = {};

  constructor() {
    // Preload sounds
    Object.entries(SOUNDS).forEach(([key, url]) => {
      const audio = new Audio(url);
      audio.preload = 'auto';
      this.audioCache[key] = audio;
    });
  }

  play(soundName: keyof typeof SOUNDS) {
    const audio = this.audioCache[soundName];
    if (audio) {
      // Reset and play
      audio.currentTime = 0;
      audio.volume = 0.4; // Keep it subtle
      audio.play().catch(e => console.debug('Audio playback blocked by browser policies until user interacts.'));
    }
  }
}

export const audioService = new AudioService();
