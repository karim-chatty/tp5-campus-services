
import { useMemo } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

import { activites, placesRestantes } from "../../data/activites";
import CarteActivite from "../../components/CarteActivite";

export default function ActivitesScreen() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const activitesFiltrees = useMemo(() => {
    return activites.filter((activite) => {
      const correspondCategorie =
        !categorie || activite.categorie === categorie;

      const correspondDisponibilite =
        disponibles !== "1" || placesRestantes(activite) > 0;

      return correspondCategorie && correspondDisponibilite;
    });
  }, [categorie, disponibles]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Toutes les activités</Text>

      <Text style={styles.subtitle}>
        {activitesFiltrees.length} activité(s) trouvée(s)
      </Text>

      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite
            activite={item}
            onPress={() => router.push(`/activites/${item.id}` as any)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucune activité ne correspond à ces filtres.
          </Text>
        }
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#172554",
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 8,
    marginBottom: 20,
  },
  list: {
    paddingBottom: 30,
  },
  empty: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 30,
    fontSize: 16,
  },
});
