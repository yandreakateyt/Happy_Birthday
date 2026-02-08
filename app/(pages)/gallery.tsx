import {
  Text,
  View,
  ScrollView,
  Image,
  StyleSheet,
} from "react-native";
import { pixelatedBrownTheme } from "../../theme";

const galleryImages = [
  require("../../assets/images/0.jpg"),
  require("../../assets/images/1.jpg"),
  require("../../assets/images/2.jpg"),
  require("../../assets/images/3.jpg"),
  require("../../assets/images/4.jpg"),
  require("../../assets/images/5.jpg"),
  require("../../assets/images/6.jpg"),
  require("../../assets/images/7.jpg"),
  require("../../assets/images/8.jpg"),
  require("../../assets/images/9.jpg"),
];

const rotations = ["-3deg", "2deg", "-2deg", "3deg", "-1.5deg", "2.5deg"];

export default function GalleryPage() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Memory Galleryy</Text>
      </View>

      <View style={styles.galleryContainer}>
        {galleryImages.map((image, index) => (
          <View
            key={index}
            style={[
              styles.polaroidCard,
              { transform: [{ rotate: rotations[index % rotations.length] }] },
            ]}
          >
            <Image source={image} style={styles.image} />
            <Text style={styles.caption}>#{index + 1}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8B4513',
  },

  scrollContent: {
    paddingBottom: pixelatedBrownTheme.spacing.l,
  },

  header: {
    paddingVertical: pixelatedBrownTheme.spacing.m,
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: pixelatedBrownTheme.colors.textLight,
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 14,
    color: pixelatedBrownTheme.colors.textLight,
    textAlign: "center",
  },

  galleryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: pixelatedBrownTheme.spacing.m,
  },

  polaroidCard: {
    backgroundColor: "#fff",
    width: "47%",                   
    aspectRatio: 3 / 4,             
    marginBottom: pixelatedBrownTheme.spacing.m,
    padding: pixelatedBrownTheme.spacing.s,
    borderRadius: pixelatedBrownTheme.borderRadius.s,
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 4,
    elevation: 5,
  },

  image: {
    width: "100%",                   
    height: "80%",                   
    resizeMode: "cover",  
    borderRadius: 4,
    marginBottom: pixelatedBrownTheme.spacing.xs,
  },

  caption: {
    fontSize: 12,
    color: pixelatedBrownTheme.colors.text,
    fontWeight: "600",
    textAlign: "center",
  },
});