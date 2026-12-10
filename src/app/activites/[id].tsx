
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

import { activites, placesRestantes } from "../../data/activites";

export default function DetailActiviteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const activite = activites.find((item) => item.id === id);

  const retourner = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)/activites" as any);
    }
  };

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Activité introuvable</Text>

        <Text style={styles.description}>
          Aucune activité ne correspond à cet identifiant.
        </Text>

        <Pressable style={styles.button} onPress={retourner}>
          <Text style={styles.buttonText}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }

  const restantes = placesRestantes(activite);

  return (
    <View style={styles.container}>
      <Pressable onPress={retourner}>
        <Text style={styles.back}>← Retour</Text>
      </Pressable>

      <Text style={styles.title}>{activite.titre}</Text>

      <Text style={styles.category}>
        Catégorie : {activite.categorie}
      </Text>

      <Text style={styles.description}>
        {activite.description}
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.info}>Lieu : {activite.lieu}</Text>

        <Text style={styles.info}>
          Capacité : {activite.capacite}
        </Text>

        <Text style={styles.info}>
          Inscrits : {activite.inscrits}
        </Text>

        <Text style={styles.info}>
          Places restantes : {restantes}
        </Text>

        <Text style={styles.status}>
          Statut : {restantes === 0 ? "Complet" : "Disponible"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 12,
  },
  back: {
    color: "#2563EB",
    fontSize: 16,
    marginBottom: 25,
  },
  category: {
    fontSize: 16,
    color: "#64748B",
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#334155",
    marginBottom: 25,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 14,
  },
  info: {
    fontSize: 16,
    color: "#334155",
  },
  status: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#15803D",
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
  },
});
