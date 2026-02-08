import {
  Text,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
} from "react-native";
import { pixelatedBrownTheme } from "../../theme";
import { useState, useEffect } from "react";

const dedicationImage = require("../../assets/images/flower.png");

export default function SongPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const songTitle = "Count on Me";
  const artist = "Bruno Mars";
  const trackId = "7l1qvxWjxcKpB9PCtBuTbU";
  const spotifyDeepLink = `spotify:track:${trackId}`;
  const spotifyWebFallback = `https://open.spotify.com/track/${trackId}`;
  const songDurationMs = 197000;

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1000;
        if (next >= songDurationMs) {
          setIsPlaying(false);
          return songDurationMs;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const openSpotify = async () => {
    try {
      const canOpen = await Linking.canOpenURL(spotifyDeepLink);
      if (canOpen) {
        await Linking.openURL(spotifyDeepLink);
      } else {
        await Linking.openURL(spotifyWebFallback);
      }
      setIsPlaying(true);
      setProgress(0);
    } catch (err) {
      console.error("Failed to open Spotify:", err);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      openSpotify();
    }
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.playerCard}
        activeOpacity={0.9}
        onPress={openSpotify}
      >
        <Image
          source={dedicationImage}
          style={styles.dedicationImage}
          resizeMode="contain"
        />

        <Text style={styles.songTitle}>{songTitle}</Text>
        <Text style={styles.artist}>{artist}</Text>

        <Text style={styles.dedicationText}>
          This is my dedication song for you, Ate Mae ♡
        </Text>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${(progress / songDurationMs) * 100}%` },
              ]}
            />
          </View>
          <View style={styles.timeRow}>
            <Text style={styles.time}>{formatTime(progress)}</Text>
            <Text style={styles.time}>
              -{formatTime(songDurationMs - progress)}
            </Text>
          </View>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity>
            <Text style={styles.controlIcon}>⏮</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={togglePlay}>
            <Text style={[styles.controlIcon, styles.playPause]}>
              {isPlaying ? "⏸" : "▶"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.controlIcon}>⏭</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      <Text style={styles.hint}>
        Tap the card or play to open in Spotify
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: pixelatedBrownTheme.colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: pixelatedBrownTheme.spacing.l,
  },

  playerCard: {
    width: "88%",
    maxWidth: 360,
    backgroundColor: "#111",
    borderRadius: 28,
    padding: 28,
    paddingTop: 36,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.55,
    shadowRadius: 18,
    elevation: 15,
  },

  dedicationImage: {
    width: 160,
    height: 160,
    marginBottom: 24,
  },

  songTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
    marginBottom: 4,
  },

  artist: {
    fontSize: 16,
    color: "#bbb",
    marginBottom: 12,
  },

  dedicationText: {
    fontSize: 16,
    color: "#e0e0e0",
    fontStyle: "italic",
    textAlign: "center",
    marginBottom: 28,
    lineHeight: 22,
  },

  progressContainer: {
    width: "100%",
    marginBottom: 28,
  },

  progressBar: {
    height: 5,
    backgroundColor: "#333",
    borderRadius: 3,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#1DB954",
    borderRadius: 3,
  },

  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  time: {
    fontSize: 13,
    color: "#aaa",
  },

  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 60,
  },

  controlIcon: {
    fontSize: 32,
    color: "#fff",
  },

  playPause: {
    fontSize: 56,
    color: "#1DB954",
  },

  hint: {
    marginTop: 28,
    fontSize: 15,
    color: pixelatedBrownTheme.colors.textLight,
    textAlign: "center",
    opacity: 0.85,
  },
});