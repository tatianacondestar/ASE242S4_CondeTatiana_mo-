import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

export default function ActividadesScreen() {
  const [actividades, setActividades] = useState([
    {
      id: 1,
      name: "Canotaje",
      description: "Nivel intermedio",
      price: 150,
      location: "Lunahuaná",
      state: true,
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [editandoId, setEditandoId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    location: "",
  });

  const abrirModalNuevo = () => {
    setEditandoId(null);
    setForm({ name: "", description: "", price: "", location: "" });
    setModalVisible(true);
  };

  const abrirModalEditar = (item) => {
    setEditandoId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      location: item.location,
    });
    setModalVisible(true);
  };

  const guardar = () => {
    if (editandoId) {
      setActividades((prev) =>
        prev.map((act) =>
          act.id === editandoId
            ? {
                ...act,
                name: form.name,
                description: form.description,
                price: Number(form.price),
                location: form.location,
              }
            : act
        )
      );
    } else {
      const nueva = {
        id: actividades.length + 1,
        name: form.name,
        description: form.description,
        price: Number(form.price),
        location: form.location,
        state: true,
      };
      setActividades([...actividades, nueva]);
    }

    setModalVisible(false);
  };

  const eliminar = (id) => {
    setActividades((prev) =>
      prev.map((act) =>
        act.id === id ? { ...act, state: false } : act
      )
    );
  };

  const restaurar = (id) => {
    setActividades((prev) =>
      prev.map((act) =>
        act.id === id ? { ...act, state: true } : act
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={actividades}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={
          <>
            <Text style={styles.title}>Actividades</Text>

            <TouchableOpacity style={styles.btnTop} onPress={abrirModalNuevo}>
              <Text style={styles.btnText}>+ Nueva Actividad</Text>
            </TouchableOpacity>
          </>
        }
        contentContainerStyle={{ paddingBottom: 120 }} // 🔥 IMPORTANTE
        renderItem={({ item }) => (
          <View style={[styles.card, { opacity: item.state ? 1 : 0.5 }]}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.location}>📍 {item.location}</Text>

            <View style={styles.dataBox}>
              <View style={styles.row}>
                <Text style={styles.label}>Descripción</Text>
                <Text style={styles.value}>{item.description}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Precio</Text>
                <Text style={styles.price}>S/ {item.price}</Text>
              </View>
            </View>

            <View style={styles.buttons}>
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: "#3498db" }]}
                onPress={() => abrirModalEditar(item)}
              >
                <Text style={styles.btnText}>Editar</Text>
              </TouchableOpacity>

              {item.state ? (
                <TouchableOpacity
                  style={[styles.btn, { backgroundColor: "#e74c3c" }]}
                  onPress={() => eliminar(item.id)}
                >
                  <Text style={styles.btnText}>Eliminar</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={[styles.btn, { backgroundColor: "#2ecc71" }]}
                  onPress={() => restaurar(item.id)}
                >
                  <Text style={styles.btnText}>Restaurar</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />

      {/* MODAL */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {editandoId ? "Editar Actividad" : "Nueva Actividad"}
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Nombre"
              value={form.name}
              onChangeText={(text) => setForm({ ...form, name: text })}
            />

            <TextInput
              style={styles.input}
              placeholder="Descripción"
              value={form.description}
              onChangeText={(text) =>
                setForm({ ...form, description: text })
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Ubicación"
              value={form.location}
              onChangeText={(text) =>
                setForm({ ...form, location: text })
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Precio"
              keyboardType="numeric"
              value={form.price}
              onChangeText={(text) => setForm({ ...form, price: text })}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#2ecc71" }]}
                onPress={guardar}
              >
                <Text style={styles.btnText}>Guardar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#e74c3c" }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.btnText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // 🔥 CLAVE PARA SCROLL
    backgroundColor: "#0f0f0f",
    padding: 10,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
  },

  btnTop: {
    backgroundColor: "#2980b9",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#1e1e1e",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  name: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  location: {
    color: "#bbb",
    marginBottom: 10,
  },

  dataBox: {
    backgroundColor: "#2a2a2a",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },

  row: { marginBottom: 8 },

  label: {
    color: "#888",
    fontSize: 12,
  },

  value: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },

  price: {
    color: "#2ecc71",
    fontSize: 16,
    fontWeight: "bold",
  },

  buttons: {
    flexDirection: "row",
    gap: 5,
  },

  btn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  btnText: {
    color: "white",
    fontWeight: "bold",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
  },

  modalBox: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 12,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    padding: 12,
    borderRadius: 8,
  },

  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  modalBtn: {
    flex: 1,
    marginHorizontal: 5,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
});