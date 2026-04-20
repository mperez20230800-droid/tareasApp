
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === '') return;
    setTasks([...tasks, { id: Date.now().toString(), text: task }]);
    setTask('');
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.calculatorBox}>

        {/* TITULO */}
        <Text style={styles.title}>
          🧮 Recordatorio de Tareas
        </Text>

        {/* INPUT */}
        <TextInput
          style={styles.input}
          placeholder="Escribe una tarea..."
          placeholderTextColor="#666"
          value={task}
          onChangeText={setTask}
        />

        {/* BOTÓN + */}
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Ionicons name="add-circle" size={28} color="black" />
          <Text style={styles.buttonText}> Añadir</Text>
        </TouchableOpacity>

        {/* LISTA DE TAREAS */}
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.taskRow}>
              <Text style={styles.taskText}>{item.text}</Text>

              {/* BOTÓN - */}
              <TouchableOpacity onPress={() => removeTask(item.id)}>
                <Ionicons name="remove-circle" size={28} color="#ef4444" />
              </TouchableOpacity>
            </View>
          )}
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    justifyContent: 'center',
    alignItems: 'center',
  },

  calculatorBox: {
    width: '90%',
    backgroundColor: '#0f172a',
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 12,
  },

  title: {
    fontSize: 22,
    color: '#22d3ee',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  input: {
    backgroundColor: '#111827',
    color: 'white',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 10,
  },

  addButton: {
    flexDirection: 'row',
    backgroundColor: '#22c55e',
    padding: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },

  taskRow: {
    flexDirection: 'row',
    backgroundColor: '#020617',
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  taskText: {
    color: 'white',
    fontSize: 16,
  },
});
