import { View, Text, StyleSheet, Pressable } from "react-native";
import { Activite, placesRestantes } from "../data/activites";

type Props = {
  activite: Activite;
  onPress: () => void;
};

export default function CarteActivite({ activite, onPress }: Props) {
  const restantes = placesRestantes(activite);
  const complet = restantes === 0;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.titre}>{activite.titre}</Text>
        <Text style={[styles.status, complet ? styles.complet : styles.disponible]}>
          {complet ? "Complet" : "Disponible"}
        </Text>
      </View>

      <Text style={styles.categorie}>
        Catégorie : {activite.categorie}
      </Text>

      <Text style={styles.places}>
        Places restantes : {restantes}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  titre: {
    flex: 1,
    fontSize: 17,
    fontWeight: "bold",
    color: "#172554",
  },
  status: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    fontSize: 12,
    fontWeight: "bold",
    overflow: "hidden",
  },
  complet: {
    backgroundColor: "#FEE2E2",
    color: "#B91C1C",
  },
  disponible: {
    backgroundColor: "#DCFCE7",
    color: "#15803D",
  },
  categorie: {
    marginTop: 10,
    fontSize: 14,
    color: "#64748B",
  },
  places: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
  },
});
