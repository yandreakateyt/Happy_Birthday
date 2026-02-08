import { Text, View, ScrollView, StyleSheet, Image, Dimensions } from "react-native";
import { pixelatedBrownTheme } from "../../theme";

const backgroundImage = require("../../assets/images/paper.png");
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export default function MessagePage() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.messageContainer}>
          <Text style={styles.title}>Happy 20th Birthday, Ate Maeee!</Text>

          <View style={styles.paperCard}>
            <View style={styles.paperEdge} />
            <View style={styles.paperInner}>
              <Text style={styles.messageText}>Dear Ate Mae,</Text>

              <Text style={styles.bodyText}>
                Honestly, if you told me back in 2019 that we'd still be here—still
                talking, still supporting each other, still choosing to stay—I
                probably wouldn't believe it. We started as online friends,
                strangers connected by art and conversations, but somehow you became
                so much more than that. You became my mentor, my safe space, my
                constant, my unbiological sister.
              </Text>

              <Text style={styles.bodyText}>
                You've been with me through so many versions of myself—the confused
                one, the excited one, the tired one, the one who wanted to give up,
                and the one who kept going anyway. You saw my ups and downs, my
                growth, my mess, and you never made me feel like I had to be
                anything else but me. And that's something I'll always be grateful
                for.
              </Text>

              <Text style={styles.bodyText}>
                As an art mentor, you inspired me in ways you probably don't even
                realize. You taught me not just techniques, but patience, trust in
                my own process, and the courage to keep creating even when I doubted
                myself. As a friend, you listened—really listened. And as my ate,
                you cared for me in a way that felt genuine, steady, and safe.
              </Text>

              <Text style={styles.bodyText}>
                We've supported each other through highs and lows, celebrated wins
                big and small, and survived days that felt heavy. Hindi man tayo
                magkadugo, pero the bond we built is real, earned, and deeply
                meaningful to me. I'm so thankful that life crossed our paths and
                that we both chose to stay.
              </Text>

              <Text style={styles.bodyText}>
                So today, I just want to say thank you—for your presence, your
                kindness, your patience, your talent, and your heart. Thank you for
                being my best friend, my ate, and someone I can always count on. I'm
                so proud of you, and I'm always rooting for you, no matter where
                life takes us.
              </Text>

              <Text style={styles.bodyText}>
                Happy 20th birthday, Ate Maeee! Here's to many more years of
                friendship, growth, and shared memories. I love you sauurrrr much!
              </Text>

              <Text
                style={[
                  styles.footer,
                  { marginTop: pixelatedBrownTheme.spacing.l },
                ]}
              >
                Your poging bff,
              </Text>

              <Text style={styles.signature}>Lei</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8B4513',
  },
  scrollContent: {
    flexGrow: 1,
    padding: pixelatedBrownTheme.spacing.l,
  },
  messageContainer: {
    flex: 1,
    paddingTop: pixelatedBrownTheme.spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: pixelatedBrownTheme.spacing.xl,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
  paperCard: {
    position: 'relative',
    marginHorizontal: pixelatedBrownTheme.spacing.m,
    backgroundColor: '#f8f5f0',
    borderRadius: pixelatedBrownTheme.borderRadius.s,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 12,
  },
  paperEdge: {
    position: 'absolute',
    top: -3,
    left: -3,
    right: -3,
    bottom: -3,
    borderRadius: pixelatedBrownTheme.borderRadius.s + 2,
    borderWidth: 1,
    borderColor: 'rgba(139, 69, 19, 0.2)',
    zIndex: -1,
  },
  paperInner: {
    padding: pixelatedBrownTheme.spacing.l,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: pixelatedBrownTheme.borderRadius.s,
  },
  messageText: {
    fontSize: 24,
    fontWeight: "bold",
    color: pixelatedBrownTheme.colors.accent,
    textAlign: "left",
    marginBottom: pixelatedBrownTheme.spacing.m,
    fontFamily: 'serif',
  },
  footer: {
    fontSize: 18,
    fontWeight: "bold",
    color: pixelatedBrownTheme.colors.primary,
    textAlign: "left",
    marginBottom: 2,
  },
  bodyText: {
    fontSize: 16,
    color: pixelatedBrownTheme.colors.text,
    lineHeight: 24,
    marginBottom: pixelatedBrownTheme.spacing.m,
    textAlign: "justify",
    fontWeight: "normal",
    fontFamily: 'serif',
  },
  signature: {
    fontSize: 18,
    fontStyle: "italic",
    color: pixelatedBrownTheme.colors.primary,
    textAlign: "left",
    marginTop: pixelatedBrownTheme.spacing.m,
    fontFamily: 'serif',
  },
});
