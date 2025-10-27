// components/TaskList.jsx

import React, { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity, Modal, SafeAreaView } from 'react-native';

// componente que mostra a lista de tarefas e recebe funcoes do app.jsx
const TaskList = ({ tasks, onEdit, onDelete, onAdd }) => {
  // guarda se o modal ta aberto
  const [modalVisible, setModalVisible] = useState(false);
  // guarda o id da tarefa que vai ser apagada
  const [taskToDelete, setTaskToDelete] = useState(null);

  // funcao que abre o modal pra confirmar exclusao
  const handleConfirmDelete = (id) => {
    setTaskToDelete(id);
    setModalVisible(true);
  };

  // funcao que realmente apaga a tarefa
  const executeDelete = () => {
    if (taskToDelete) {
      onDelete(taskToDelete); // chama a funcao que veio la do app.jsx
    }
    setModalVisible(false);
    setTaskToDelete(null);
  };

  // funcao que mostra cada item da lista
  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      <View style={styles.taskInfo}>
        {/* titulo da tarefa, riscado se estiver concluida */}
        <Text style={[styles.taskTitle, item.completed && styles.taskCompleted]}>
          {item.title}
        </Text>
        {/* descricao da tarefa */}
        <Text>{item.description}</Text>
      </View>

      {/* botoes de editar e excluir */}
      <View style={styles.taskActions}>
        <TouchableOpacity style={styles.button} onPress={() => onEdit(item)}>
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={() => handleConfirmDelete(item.ID)}
        >
          <Text style={styles.buttonText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* lista de tarefas */}
      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.ID.toString()}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhuma tarefa encontrada.</Text>}
      />

      {/* botao pra adicionar nova tarefa */}
      <Button title="Adicionar Nova Tarefa" onPress={onAdd} />

      {/* modal que aparece pra confirmar antes de apagar */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>Tem certeza que deseja excluir esta tarefa?</Text>
            <View style={styles.modalActions}>
              <Button title="Cancelar" onPress={() => setModalVisible(false)} />
              <Button title="Excluir" color="red" onPress={executeDelete} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f5f5f5',
  },
  taskItem: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  taskCompleted: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  taskActions: {
    flexDirection: 'row',
  },
  button: {
    backgroundColor: '#007bff',
    padding: 8,
    borderRadius: 5,
    marginLeft: 10,
  },
  deleteButton: {
    backgroundColor: '#dc3545',
  },
  buttonText: {
    color: 'white',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
  // estilos do modal
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
  },
});

export default TaskList;
