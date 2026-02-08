import { Text, View, StyleSheet, Image } from "react-native";
import { pixelatedBrownTheme } from "../theme";

export default function Index() {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/images/flower.png')} 
        style={styles.logo}
      />
      <Text style={styles.title}>Happy 20th Birthday, Ate Maeee!</Text>
      <Text style={styles.subtitle}>here's my simple gift for youu, <b>I recommend you to open the "Song" first, then play the songg!</b> <br /><b>- Lei</b></Text>
      <View style={styles.navContainer}>
        <Text style={styles.navText}>“Today isn’t just your birthday—it’s a reminder that you exist, and that’s enough to celebrate.”</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#8B4513',
    padding: pixelatedBrownTheme.spacing.l,
  },
  logo: {
    width: 320,
    height: 320,
    marginTop: -70,
    marginBottom: pixelatedBrownTheme.spacing.xl,
    borderRadius: pixelatedBrownTheme.borderRadius.s,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: pixelatedBrownTheme.spacing.m,
  },
  subtitle: {
    fontSize: 18,
    color: "white",
    textAlign: "center",
    marginBottom: pixelatedBrownTheme.spacing.xl,
  },
  navContainer: {
    backgroundColor: '#de9f73',
    padding: 8,
    borderRadius: pixelatedBrownTheme.borderRadius.s,
    alignItems: "center",
  },
  navText: {
    fontSize: 16,
    color: pixelatedBrownTheme.colors.text,
    textAlign: "center",
    fontWeight: "bold",
  },
});